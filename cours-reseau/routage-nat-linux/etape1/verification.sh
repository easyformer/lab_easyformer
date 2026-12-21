#!/bin/bash
test "$(cat /proc/sys/net/ipv4/ip_forward)" = "1" || exit 1
echo "Étape 1 : réussi"
