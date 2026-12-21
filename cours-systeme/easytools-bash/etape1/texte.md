# Étape 1 — Les données : tableaux associatifs

Créez `/root/atelier/mini-tools.sh` :

```bash
mkdir -p /root/atelier
cat > /root/atelier/mini-tools.sh <<'EOF'
#!/usr/bin/env bash
set -euo pipefail

declare -A helpDescriptions=([sauvegarde]="Lance la sauvegarde complète" [audit]="Vérifie les permissions sensibles")
declare -A commutatorLetters=([sauvegarde]=a [audit]=b)
declare -A commutatorWords=([sauvegarde]=sauvegarde [audit]=audit)
EOF
chmod +x /root/atelier/mini-tools.sh
```{{exec}}

**Exercice** : vérifiez que le script tourne sans erreur (il ne fait rien encore) :

```bash
/root/atelier/mini-tools.sh && echo "OK"
```{{exec}}
