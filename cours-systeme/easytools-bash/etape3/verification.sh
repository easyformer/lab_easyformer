#!/bin/bash
/root/atelier/mini-tools.sh -a | grep -q "Sauvegarde : OK" || exit 1
/root/atelier/mini-tools.sh --audit | grep -q "Audit : OK" || exit 1
if /root/atelier/mini-tools.sh --inconnu >/dev/null 2>&1; then
  exit 1
fi
echo "Étape 3 : réussi"
