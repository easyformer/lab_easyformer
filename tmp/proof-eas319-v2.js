// EAS-319 v2 : preuves anti-exécution (relecture Nadia) — navigateur Steel interne
const fs = require('fs');
const pw = require('playwright-core');
const BASE = 'http://10.13.131.22:8091/';
const PAYLOAD = 'window.__pwned=1;fetch("/exfil-NADIA")';

(async () => {
  const browser = await pw.chromium.connectOverCDP('ws://127.0.0.1:3000/');
  const ctx = browser.contexts()[0] || await browser.newContext();
  const page = ctx.pages()[0] || await ctx.newPage();
  const res = {};

  // --- État propre, contenus piégés pré-chargés via localStorage (comme un contenu collé) ---
  await page.goto(BASE, { waitUntil: 'load' });
  await page.evaluate(`localStorage.clear(); sessionStorage.clear();`);
  const trapMd = `# Lab piege\n\n<img src=x onerror="${PAYLOAD}">\n`;
  const trappedFiles = [
    ['intro.md', { name: 'intro.md', content: trapMd, isDirectory: false, path: 'intro.md' }],
    ['<img src=x onerror="' + PAYLOAD + '">.md', { name: '<img src=x onerror="' + PAYLOAD + '">.md', content: 'x', isDirectory: false, path: '<img src=x onerror="' + PAYLOAD + '">.md' }],
    ['index.json', { name: 'index.json', content: JSON.stringify({ title: '<img src=x onerror="' + PAYLOAD + '">', description: 'd' }), isDirectory: false, path: 'index.json' }]
  ];
  await page.evaluate(`localStorage.setItem('files', JSON.stringify(${JSON.stringify(trappedFiles)}));
    localStorage.setItem('previousSubmissions', JSON.stringify([{ id: '1', labName: '<img src=x onerror="' + ${JSON.stringify(PAYLOAD)} + '">', authorName: '', timestamp: Date.now(), files: [] }]));`);
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForTimeout(800);
  res.pwned_au_chargement = await page.evaluate('!!window.__pwned');

  // 1. Aperçu : contenu piégé rendu sans exécution
  await page.fill('#markdownInput', trapMd);
  await page.waitForTimeout(1200);
  res.apercu_pwned = await page.evaluate('!!window.__pwned');
  res.apercu_html_img_onerror = await page.evaluate(`!!document.querySelector('#markdownPreview img[onerror]')`);

  // 2. Nom de fichier piégé dans l'arborescence
  res.nom_fichier_dans_arbre = await page.evaluate(`document.querySelector('.file-name')?.textContent?.slice(0, 30)`);
  res.nom_fichier_img_dans_dom = await page.evaluate(`!!document.querySelector('#fileList img[onerror]')`);

  // 3. Historique des révisions
  await page.click('#historyBtn');
  await page.waitForTimeout(600);
  res.historique_pwned = await page.evaluate('!!window.__pwned');
  res.historique_img_onerror = await page.evaluate(`!!document.querySelector('.revision-history-dialog img[onerror]')`);
  res.historique_titre_texte = await page.evaluate(`document.querySelector('.revision-item-title')?.textContent?.slice(0, 40)`);
  // fermer l'historique
  await page.evaluate(`document.querySelector('#closeRevisionHistoryBtn')?.click()`);

  // 4. Générateur index.json (titre piégé)
  await page.click('#generateIndexJsonButton');
  await page.waitForTimeout(600);
  res.indexjson_pwned = await page.evaluate('!!window.__pwned');
  res.indexjson_img_onerror = await page.evaluate(`!!document.querySelector('#indexJsonForm img[onerror]')`);
  res.indexjson_titre_valeur = await page.evaluate(`document.querySelector('#labTitle')?.value?.slice(0, 40)`);
  // fermer le générateur
  await page.evaluate(`document.querySelector('.index-json-dialog .close-btn, .modal-content .close-btn')?.click(); document.querySelectorAll('.modal-content, [class*=generator]').forEach(e => e.closest('div[class*=dialog], [class*=modal]')?.remove());`);

  // 5. Entrée : la fenêtre du nom du lab reste ouverte après Entrée du jeton
  await page.click('#deployBtn');
  await page.waitForTimeout(300);
  await page.fill('#githubTokenInput', 'TEST_TOKEN_RUNTIME_eas319');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(600);
  res.labname_dialog_apres_entree = await page.evaluate(`!!document.querySelector('#labNameInput')`);
  res.selection_fichiers_ouverte_trop_tot = await page.evaluate(`!!document.querySelector('#deployAllBtn')`);
  res.labname_valeur = await page.evaluate(`document.querySelector('#labNameInput')?.value`);
  // changer le nom puis Entrée -> la sélection des fichiers s'ouvre
  await page.fill('#labNameInput', 'mon-lab-test');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(600);
  res.selection_fichiers_apres_2e_entree = await page.evaluate(`!!document.querySelector('#deployAllBtn')`);
  // annuler la sélection (aucune écriture GitHub)
  await page.evaluate(`document.querySelector('#cancelDeployBtn')?.click()`);
  res.jeton_session_storage = await page.evaluate(`sessionStorage.getItem('githubToken')?.slice(0, 10) + '…'`);

  // aucune requête d'exfiltration n'a dû passer
  res.pwned_final = await page.evaluate('!!window.__pwned');
  console.log(JSON.stringify(res, null, 2));
  await browser.close();
})().catch(e => { console.error('ERREUR: ' + e.message); process.exit(1); });
