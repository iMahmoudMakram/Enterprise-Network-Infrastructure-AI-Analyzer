
---

# Repository Structure



# Enterprise Network Infrastructure & AI Analyzer

> A practical enterprise networking project implementing a secure multi-branch infrastructure using Cisco Packet Tracer, enhanced with an AI-powered Network Analyzer for intelligent configuration analysis, interactive dashboards, and automated reporting.


# Overview

**Enterprise Network Infrastructure & AI Analyzer** is a practical project developed after completing the **Huawei ICT Academy – Data Communication and Network Technology** course.

The project demonstrates the design, implementation, configuration, testing, and documentation of a complete enterprise network connecting a Headquarters (HQ) with multiple Branch Offices using Cisco technologies and enterprise networking best practices.

To extend the project beyond traditional networking, an **AI Network Analyzer** prototype was developed using **Prompt Engineering with HTML, CSS, and JavaScript**. The analyzer provides interactive dashboards, configuration analysis, infrastructure reports, and detailed information about every network device and service.

This is **not a graduation project**. It is a practical implementation of the networking concepts learned throughout the Huawei ICT Academy course, enhanced with my own AI-based solution for enterprise network analysis.

---

# Live Demo

Explore the AI Network Analyzer prototype:

[Open AI Network Analyzer Demo](LIVE-DEMO.md)

---

# Project Features

## Enterprise Network

- Multi-Branch Enterprise Architecture
- Headquarters (HQ)
- Branch Office 1
- Branch Office 2
- Layer-3 Core Switching
- Enterprise VLAN Design
- Inter-VLAN Routing
- Dynamic Routing using OSPF
- Cisco ASA Firewall
- Network Address Translation (NAT)
- SSH Secure Remote Management
- DHCP Relay
- Wireless Network (Wi-Fi)

---

## Enterprise Services

- Centralized DHCP Server
- Internal DNS Server
- Enterprise Web Server
- Enterprise FTP Server

---

## AI Network Analyzer

The AI Network Analyzer provides an intelligent interface for analyzing Cisco network configurations.

### Features

- Configuration Analysis
- Interactive Dashboard
- Executive Summary
- Device Inventory
- IP Address Summary
- VLAN Analysis
- Routing Analysis
- Firewall Analysis
- DHCP Analysis
- DNS Analysis
- Network Health Report
- Infrastructure Recommendations

---

# Network Architecture

```
                   Internet
                       │
                 ISP Router
                       │
               Cisco ASA Firewall
                       │
                    HQ-R1
                       │
             Layer-3 Core Switch
                       │
 ──────────────────────────────────────────────

 VLAN10   VLAN20   VLAN30   VLAN40   VLAN50

 Admin      HR       IT    Servers    WiFi

                       │
                 OSPF Area 0
                 /          \
                /            \
          Branch 1       Branch 2
```

---

# Technologies Used

## Networking

- Cisco Packet Tracer
- Cisco IOS
- Cisco ASA Firewall
- OSPF
- VLANs
- Inter-VLAN Routing
- NAT
- SSH
- DHCP
- DNS
- FTP
- HTTP
- DHCP Relay
- Wireless Networking

---

## Front-End

- HTML5
- CSS3
- JavaScript (Vanilla)

**Developed using Prompt Engineering with HTML, CSS & JavaScript.**

---

# Enterprise Infrastructure

## Headquarters

- HQ-R1
- Layer-3 Core Switch
- Cisco ASA Firewall
- Enterprise Servers

---

## Branch Office 1

- BR1-R1
- Access Switch
- Enterprise LAN

---

## Branch Office 2

- BR2-R1
- Access Switch
- Wireless Access Point
- Enterprise LAN

---

# Server Infrastructure

| Service | IP Address |
|----------|------------|
| DHCP Server | 10.10.40.10 |
| DNS Server | 10.10.40.20 |
| Web Server | 10.10.40.30 |
| FTP Server | 10.10.40.40 |

---

# DHCP Pools

The centralized DHCP server automatically allocates IP addresses to all enterprise departments.

Configured DHCP Pools:

- Admin
- HR
- IT
- WiFi
- BR1
- BR2

---

# DNS Records

| Hostname | IP Address |
|-----------|------------|
| dhcp.company.local | 10.10.40.10 |
| dns.company.local | 10.10.40.20 |
| www.company.local | 10.10.40.30 |
| ftp.company.local | 10.10.40.40 |

---

# Security

The enterprise network includes multiple security mechanisms:

- Cisco ASA Firewall
- SSH Remote Management
- Access Control Lists (ACL)
- NAT
- VLAN Segmentation
- Enterprise Network Isolation

---
Enterprise-Network-Infrastructure-AI-Analyzer
│
├── README.md
├── LICENSE
│
├── Packet-Tracer/
│   └── Enterprise Network Infrastructure & AI Analyzer.pkt
│
├── Documentation/
│   ├── Network Topology.png
│   ├── OSPF Routing Table.png
│   ├── Trunk Configuration of HQ-Core.png
│   ├── VLAN Configuration of HQ-Core.png
│   ├── VLAN Configuration of BR1-SW.png
│   ├── VLAN Configuration of BR2-SW.png
│   ├── Connectivity Test of HQ-R1.png
│   ├── Connectivity Test of HQ-Core.png
│   ├── Connectivity Test of DHCP.png
│   ├── Connectivity Test of Laptop.png
│   └── Laptop DHCP.png
│
├── Configurations/
│   ├── Admin-SW.txt
│   ├── BR1-R1.txt
│   ├── BR2-R1.txt
│   ├── ASA-Firewall.txt
│   ├── HQ-Core.txt
│   ├── HQ-R1.txt
│   ├── HR-SW.txt
│   ├── ISP-R1.txt
│   └── IT-SW.txt
│
├── Servers/
│   ├── DHCP/
│   │   ├── DHCP Configuration.png
│   │   └── README.md
│   │
│   ├── DNS/
│   │   ├── DNS Records.png
│   │   └── README.md
│   │
│   ├── WEB/
│   │   ├── WEB Server Test.png
│   │   └── README.md
│   │
│   └── FTP/
│       ├── FTP Server.png
│       ├── FTP Server Test.png
│       └── README.md
│
└── AI-Network-Analyzer/
    ├── index.html
    ├── style.css
    ├── script.js
    ├── assets/
    └── README.md

---

# Author

**Mahmoud Makram**

- Telecommunication Engineering Student
- Huawei ICT Academy Student
- AI Developer

--- 

# Project Highlights

- Multi-Branch Enterprise Network
- Layer-3 Core Switching & Inter-VLAN Routing
- Dynamic Routing using OSPF
- Cisco ASA Firewall & NAT
- Centralized DHCP & DNS Services
- Enterprise Web & FTP Servers
- Secure Remote Management using SSH
- Wireless Infrastructure with DHCP Relay
- AI Network Analyzer Prototype
- Interactive Network Dashboard
- Configuration & Infrastructure Analysis
- Developed using Prompt Engineering with HTML, CSS & JavaScript

---

# License

Distributed under the **MIT License**. See the `LICENSE` file for more information.