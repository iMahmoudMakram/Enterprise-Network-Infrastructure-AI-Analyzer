# DHCP Server Configuration

## Overview

The enterprise network uses a centralized DHCP server located in the HQ Server VLAN (VLAN 40).

Instead of deploying a DHCP server at each branch office, DHCP Relay (`ip helper-address`) is configured on branch routers to forward DHCP requests to the central server.

This design simplifies IP address management and provides a scalable solution for multi-branch enterprise environments.

---

## Server Information

| Parameter | Value |
|----------|-------|
| Server IP | 10.10.40.10 |
| Service | DHCP |
| Status | Enabled |

---

## Features

- Centralized DHCP management
- Automatic IP assignment
- Supports Headquarters and Branch Offices
- DHCP Relay (IP Helper Address)
- Separate address pools for different networks
- Reduced administrative overhead

---

## DHCP Relay

Branch routers forward DHCP Discover packets using:

```
ip helper-address 10.10.40.10
```

---

## Benefits

- Easier administration
- Centralized configuration
- Simplified maintenance
- Enterprise-ready architecture

---

## Screenshot

See:

**DHCP Configuration.png**