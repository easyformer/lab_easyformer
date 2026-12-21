# Étape 2 — Le service systemd d'ipforward-service

Reproduisez le script d'Alex :

```bash
cat > /root/routage/ipforwardstart.sh <<'EOF'
#!/bin/bash
echo 1 > /proc/sys/net/ipv4/ip_forward
echo "Le routage est actif"
EOF
cat > /root/routage/ipforwardstop.sh <<'EOF'
#!/bin/bash
echo 0 > /proc/sys/net/ipv4/ip_forward
echo "Le routage est inactif"
EOF
chmod +x /root/routage/ipforward*.sh

cat > /etc/systemd/system/ipforward.service <<'EOF'
[Unit]
Description=Activation du routage
After=network-online.target

[Service]
Type=oneshot
RemainAfterExit=yes
ExecStart=/root/routage/ipforwardstart.sh
ExecStop=/root/routage/ipforwardstop.sh

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
```{{exec}}

Testez la bascule :

```bash
systemctl start ipforward; cat /proc/sys/net/ipv4/ip_forward
systemctl stop ipforward;  cat /proc/sys/net/ipv4/ip_forward
```{{exec}}

**Exercice** : vérifiez 1 après `start`, 0 après `stop`, puis relancez `start` pour l'étape 3.
