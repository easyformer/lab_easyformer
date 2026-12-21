# Étape 3 — Le NAT MASQUERADE

Posez la règle de translation (ici le "réseau interne" est fictif, l'essentiel est le mécanisme) :

```bash
iptables -t nat -A POSTROUTING -o $(ip route show default | awk '{print $5}') -s 10.200.0.0/24 -j MASQUERADE
iptables -t nat -L POSTROUTING -n -v
```{{exec}}

Le service `ipforward` est encore actif ; générez un flux et regardez la table de connexions :

```bash
conntrack -L 2>/dev/null | head -n 5
```{{exec}}

**Exercice** : identifiez la ligne POSTROUTING de votre règle et son compteur ; notez qu'une entrée conntrack décrit un flux dans les deux sens.
