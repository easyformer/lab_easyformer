#!/bin/bash
/root/atelier/mini-tools.sh --help | grep -q -- '--sauvegarde' || exit 1
/root/atelier/mini-tools.sh --help | grep -q 'audit' || exit 1
echo "Étape 2 : réussi"
