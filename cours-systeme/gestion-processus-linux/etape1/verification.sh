#!/bin/bash
# Étape 1 : l'apprenant doit chercher le PID de systemd et l'écrire dans /tmp/pid-systemd.txt
FICHIER=/tmp/pid-systemd.txt
if [[ ! -s "$FICHIER" ]]; then
    echo "Écrivez le PID du processus systemd dans /tmp/pid-systemd.txt (exercice de l'étape 1)"
    exit 1
fi
PID=$(tr -d '[:space:]' < "$FICHIER")
if ! [[ "$PID" =~ ^[0-9]+$ ]]; then
    echo "/tmp/pid-systemd.txt doit contenir un PID numérique"
    exit 1
fi
if ! ps -p "$PID" -o comm= 2>/dev/null | grep -q systemd; then
    echo "Le PID de /tmp/pid-systemd.txt n'est pas celui du processus systemd"
    exit 1
fi
echo "done"
exit 0
