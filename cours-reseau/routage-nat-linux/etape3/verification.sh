#!/bin/bash
iptables -t nat -C POSTROUTING -o $(ip route show default | awk '{print $5}') -s 10.200.0.0/24 -j MASQUERADE 2>/dev/null || exit 1
systemctl is-active ipforward >/dev/null || exit 1
echo "Étape 3 : réussi"
