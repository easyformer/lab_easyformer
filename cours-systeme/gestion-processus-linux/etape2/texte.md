## Étape 2 : Manipulation des processus

Démarrez un processus en arrière-plan :

```bash
sleep 300 &
```{{exec}}

Listez les jobs :

```bash
jobs
```{{exec}}

Terminez un processus avec `kill` :

```bash
kill -l # Liste des signaux
```{{exec}}

**Exercice :**
1. Démarrez 2 processus `sleep 600`
2. Écrivez le PID du deuxième dans `/tmp/pid-sleep2.txt` — `jobs -l` donne le PID de chaque job :

```bash
sleep 600 &
sleep 600 &
jobs -l
echo <PID du deuxième> > /tmp/pid-sleep2.txt
```{{copy}}
3. Terminez le deuxième processus avec `kill`

<div style="text-align: right; font-style: italic; margin-top: 30px;">
by ouss
</div>