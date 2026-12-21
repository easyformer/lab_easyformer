# Étape 2 — L'aide générée

Ajoutez la fonction qui lit les tableaux :

```bash
cat >> /root/atelier/mini-tools.sh <<'EOF'

printHelp() {
  echo "Utilisation : mini-tools.sh [option]"
  for fonction in "${!helpDescriptions[@]}"; do
    echo "  -${commutatorLetters[$fonction]} / --${commutatorWords[$fonction]}"
    echo "      ${helpDescriptions[$fonction]}"
  done
}
[[ ${1:-} == -h || ${1:-} == --help ]] && { printHelp; exit 0; }
EOF
```{{exec}}

```bash
/root/atelier/mini-tools.sh --help
```{{exec}}

**Exercice** : l'aide liste les deux entrées — elle est dérivée des données, pas écrite à la main.
