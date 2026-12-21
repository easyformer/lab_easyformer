# Étape 3 — Les commutateurs

Ajoutez la boucle d'entrée :

```bash
cat >> /root/atelier/mini-tools.sh <<'EOF'

lancer_sauvegarde() { echo "Sauvegarde : OK"; }
lancer_audit()      { echo "Audit : OK"; }

[[ $# -eq 0 ]] && { echo "Aucune option : utilisez --help"; exit 1; }
while [[ $# -gt 0 ]]; do
  case "$1" in
    -a|--sauvegarde) lancer_sauvegarde ;;
    -b|--audit)      lancer_audit ;;
    *) printHelp; exit 1 ;;
  esac
  shift
done
EOF
/root/atelier/mini-tools.sh -a
```{{exec}}

**Exercice** : testez `-a`, `--sauvegarde`, `-b`, une option inconnue (aide + code 1), et vérifiez les codes de retour avec `echo $?`.
