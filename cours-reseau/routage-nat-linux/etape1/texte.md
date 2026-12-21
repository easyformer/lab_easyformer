# Étape 1 — Lire et activer le routage

Lisez d'abord l'état :

```bash
cat /proc/sys/net/ipv4/ip_forward
ip route show
```{{exec}}

Activez le commutateur :

```bash
echo 1 > /proc/sys/net/ipv4/ip_forward
cat /proc/sys/net/ipv4/ip_forward
```{{exec}}

**Exercice** : constatez la valeur avant (0) et après (1). C'est en RAM : un reboot la remettrait à zéro — d'où l'étape 2.
