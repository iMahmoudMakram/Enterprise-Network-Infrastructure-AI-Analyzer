# Enterprise Server Infrastructure

## Overview

This project implements a centralized enterprise server infrastructure designed to support a multi-branch network.

All core services are hosted in the Headquarters (HQ) Server VLAN (VLAN 40) and are accessible from both the headquarters and branch offices through OSPF routing and DHCP Relay.

The server infrastructure provides automatic IP address assignment, internal name resolution, web hosting, and centralized file sharing.

---

## Server Architecture

| Server | IP Address | Purpose |
|---------|------------|---------|
| DHCP Server | 10.10.40.10 | Centralized IP Address Assignment |
| DNS Server | 10.10.40.20 | Internal Name Resolution |
| Web Server | 10.10.40.30 | Company Intranet Website |
| FTP Server | 10.10.40.40 | Enterprise File Sharing |

---

## Services

### DHCP Server
- Centralized DHCP Management
- DHCP Relay Support
- Automatic IP Assignment
- Supports Headquarters and Branch Offices

---

### DNS Server
- Internal DNS Resolution
- company.local DNS Zone
- Resolves Enterprise Services
- Supports Web and FTP Servers

---

### Web Server
- Internal Company Website
- HTTP Service
- Accessible through DNS
- Enterprise Intranet

---

### FTP Server
- Centralized File Storage
- User Authentication
- Internal File Sharing
- Department Access

---

## Network Integration

All servers are located inside the HQ Server VLAN and communicate with branch offices through:

- OSPF Dynamic Routing
- DHCP Relay (IP Helper Address)
- VLAN Segmentation
- Cisco ASA Firewall
- Network Address Translation (NAT)

---

## Enterprise Features

- Centralized Services
- Multi-Branch Connectivity
- Dynamic Routing (OSPF)
- VLAN-Based Network Segmentation
- Centralized DHCP
- Internal DNS
- Secure FTP Access
- Internal Web Services
- Enterprise Firewall Protection

---

Each folder contains the configuration overview and screenshots for the corresponding service.