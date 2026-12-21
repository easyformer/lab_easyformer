#!/bin/bash
# Étape 2 : l'apprenant démarre 2 sleep 600, écrit le PID du deuxième dans /tmp/pid-sleep2.txt, puis le tue
FICHIER=/tmp/pid-sleep2.txt
if [[ ! -s "$FICHIER" ]]; then
    echo "Écrivez le PID du deuxième sleep 600 dans /tmp/pid-sleep2.txt (exercice de l'étape 2)"
    exit 1
fi
PID=$(tr -d '[:space:]' < "$FICHIER")
if ! [[ "$PID" =~ ^[0-9]+$ ]]; then
    echo "/tmp/pid-sleep2.txt doit contenir un PID numérique"
    exit 1
fi
if ps -p "$PID" > /dev/null 2>&1; then
    echo "Le processus $PID tourne encore : terminez le deuxième sleep 600 avec kill"
    exit 1
fi
if ! pgrep -ax sleep 2>/dev/null | grep -q ' 600$'; then
    echo "Le premier sleep 600 doit rester actif : démarrez les deux processus, puis terminez seulement le deuxième"
    exit 1
fi
echo "done"
exit 0
