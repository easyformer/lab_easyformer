#!/bin/bash
test -x /root/atelier/mini-tools.sh || exit 1
grep -q 'declare -A helpDescriptions' /root/atelier/mini-tools.sh || exit 1
grep -q 'declare -A commutatorLetters' /root/atelier/mini-tools.sh || exit 1
echo "Étape 1 : réussi"
