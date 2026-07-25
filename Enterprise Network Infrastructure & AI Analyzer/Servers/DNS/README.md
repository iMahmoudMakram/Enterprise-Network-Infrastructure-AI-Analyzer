# DNS Server Configuration

## Overview

The DNS server provides centralized name resolution for all enterprise services across the Headquarters and Branch Offices.

Instead of accessing services using IP addresses, users can use friendly Fully Qualified Domain Names (FQDNs), making network resources easier to manage and access.

---

## Server Information

| Parameter | Value |
|----------|-------|
| Server Name | DNS Server |
| Server IP | 10.10.40.20 |
| Service | DNS |
| Status | Enabled |
| DNS Zone | company.local |

---

## DNS Records

### A Records

| Hostname | IP Address |
|-----------|------------|
| dhcp.company.local | 10.10.40.10 |
| dns.company.local | 10.10.40.20 |
| www.company.local | 10.10.40.30 |
| ftp.company.local | 10.10.40.40 |

---

## DNS Services

The DNS server provides name resolution for the following enterprise services:

- **dhcp.company.local** → DHCP Server
- **dns.company.local** → DNS Server
- **www.company.local** → Internal Web Server
- **ftp.company.local** → FTP Server

---

## Features

- Centralized DNS Management
- Internal Name Resolution
- Enterprise Domain (company.local)
- Supports DHCP, DNS, Web, and FTP Services
- Faster Access to Network Resources
- Simplified Network Administration

---

## Benefits

- Human-readable hostnames
- Centralized service discovery
- Simplified network administration
- Enterprise-standard naming convention
- Improved scalability for future services

---

## Screenshot

See:

**DNS Records.png**