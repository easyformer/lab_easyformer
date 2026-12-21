#!/bin/bash
systemctl start ipforward 2>/dev/null
test "$(cat /proc/sys/net/ipv4/ip_forward)" = "1" || exit 1
systemctl stop ipforward 2>/dev/null
test "$(cat /proc/sys/net/ipv4/ip_forward)" = "0" || exit 1
systemctl start ipforward 2>/dev/null
systemctl is-active ipforward >/dev/null || exit 1
echo "Étape 2 : réussi"
