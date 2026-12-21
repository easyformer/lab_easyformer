#!/bin/bash
apt-get update >/dev/null 2>&1
apt-get install -y conntrack iptables iproute2 >/dev/null 2>&1
mkdir -p /root/routage
