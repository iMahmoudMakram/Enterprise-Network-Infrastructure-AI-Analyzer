/* ==========================================================================
   ENTERPRISE NETWORK INFRASTRUCTURE & AI ANALYZER - INTERACTIVE ENGINE
   Developer: Mahmoud Makram (Telecommunications Engineer & AI Developer)
   Course: Huawei ICT Academy - Data Communication and Network Technology
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. Permanent Realistic Enterprise Light Theme
     -------------------------------------------------------------------------- */
  const htmlElement = document.documentElement;
  htmlElement.setAttribute('data-theme', 'light');

  /* --------------------------------------------------------------------------
     2. Mobile Hamburger Menu Toggle
     -------------------------------------------------------------------------- */
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  /* --------------------------------------------------------------------------
     3. Smooth Scroll & Section Observer
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinksList = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinksList.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  /* --------------------------------------------------------------------------
     4. Universal Device & Infrastructure Configuration Dataset
     -------------------------------------------------------------------------- */
  const projectDataset = {

    /* ── HQ ROUTER ─────────────────────────────────────────────────── */
    'HQ-R1': {
      title: "HQ-R1 — Headquarters Router",
      badge: "Headquarters Router · OSPF 3.3.3.3",
      table: [
        { key: "Device Name",          val: "HQ-R1" },
        { key: "Role",                 val: "Headquarters Core Router" },
        { key: "Router ID",            val: "3.3.3.3" },
        { key: "Routing Protocol",     val: "OSPF Process 1 — Area 0" },
        { key: "Advertised Network 1", val: "172.16.1.0 /30" },
        { key: "Advertised Network 2", val: "172.16.1.4 /30" },
        { key: "Advertised Network 3", val: "10.10.60.0 /30" },
        { key: "OSPF Neighbor 1",      val: "HQ-Core" },
        { key: "OSPF Neighbor 2",      val: "BR1-R1" },
        { key: "OSPF Neighbor 3",      val: "BR2-R1" }
      ],
      cli: `HQ-R1# show running-config
!
hostname HQ-R1
!
router ospf 1
 router-id 3.3.3.3
 network 172.16.1.0 0.0.0.3 area 0
 network 172.16.1.4 0.0.0.3 area 0
 network 10.10.60.0 0.0.0.3 area 0
!
interface GigabitEthernet0/0/0
 ip address 10.10.60.1 255.255.255.252
 no shutdown`
    },

    /* ── HQ CORE SWITCH ─────────────────────────────────────────────── */
    'HQ-Core': {
      title: "HQ-Core — Layer-3 Core Switch",
      badge: "Core Switch · Inter-VLAN Gateway",
      table: [
        { key: "Device",               val: "Layer-3 Core Switch" },
        { key: "Management IP",        val: "10.10.60.2" },
        { key: "Inter-VLAN Routing",   val: "Enabled (ip routing)" },
        { key: "VLAN 10 SVI (Admin)",  val: "10.10.10.1 /24" },
        { key: "VLAN 20 SVI (HR)",     val: "10.10.20.1 /24" },
        { key: "VLAN 30 SVI (IT)",     val: "10.10.30.1 /24" },
        { key: "VLAN 40 SVI (Servers)",val: "10.10.40.1 /24" },
        { key: "VLAN 50 SVI (WiFi)",   val: "10.10.50.1 /24" },
        { key: "DHCP Relay Target",    val: "10.10.40.10" }
      ],
      cli: `HQ-Core(config)# ip routing
!
interface Vlan10
 ip address 10.10.10.1 255.255.255.0
 ip helper-address 10.10.40.10
!
interface Vlan20
 ip address 10.10.20.1 255.255.255.0
 ip helper-address 10.10.40.10
!
interface Vlan30
 ip address 10.10.30.1 255.255.255.0
 ip helper-address 10.10.40.10
!
interface Vlan40
 ip address 10.10.40.1 255.255.255.0
 ip helper-address 10.10.40.10
!
interface Vlan50
 ip address 10.10.50.1 255.255.255.0
 ip helper-address 10.10.40.10`
    },

    /* ── BRANCH OFFICE 1 ────────────────────────────────────────────── */
    'BR1-R1': {
      title: "BR1-R1 — Branch Office 1 Router",
      badge: "Branch Office 1 · Gateway 192.168.1.1",
      table: [
        { key: "Device Name",      val: "BR1-R1" },
        { key: "Role",             val: "Branch Office 1 Router" },
        { key: "LAN Gateway",      val: "192.168.1.1 /24" },
        { key: "Routing Protocol", val: "OSPF Process 1 — Area 0" },
        { key: "DHCP Relay",       val: "10.10.40.10 (Central DHCP Server)" }
      ],
      cli: `BR1-R1# show ip interface brief
Interface               IP-Address      OK? Method Status
GigabitEthernet0/0/0   172.16.1.2      YES manual up
GigabitEthernet0/0/1   192.168.1.1     YES manual up
!
interface GigabitEthernet0/0/1
 ip address 192.168.1.1 255.255.255.0
 ip helper-address 10.10.40.10
 no shutdown`
    },

    /* ── BRANCH OFFICE 2 ────────────────────────────────────────────── */
    'BR2-R1': {
      title: "BR2-R1 — Branch Office 2 Router",
      badge: "Branch Office 2 · LAN + Wireless Gateway",
      table: [
        { key: "Device Name",       val: "BR2-R1" },
        { key: "Role",              val: "Branch Office 2 Router" },
        { key: "LAN Gateway",       val: "192.168.2.1 /24" },
        { key: "Wireless Gateway",  val: "192.168.50.1 /24" },
        { key: "Routing Protocol",  val: "OSPF Process 1 — Area 0" },
        { key: "DHCP Relay (LAN)",  val: "10.10.40.10" },
        { key: "DHCP Relay (WiFi)", val: "10.10.40.10" }
      ],
      cli: `BR2-R1# show running-config
!
interface GigabitEthernet0/0/0
 ip address 172.16.1.6 255.255.255.252
 no shutdown
!
interface GigabitEthernet0/0/1
 ip address 192.168.2.1 255.255.255.0
 ip helper-address 10.10.40.10
 no shutdown
!
interface GigabitEthernet0/0/2
 ip address 192.168.50.1 255.255.255.0
 ip helper-address 10.10.40.10
 no shutdown`
    },

    /* ── CISCO ASA FIREWALL ─────────────────────────────────────────── */
    'Cisco ASA Firewall': {
      title: "Cisco ASA — Enterprise Perimeter Firewall",
      badge: "Perimeter Security · NAT · SSH",
      table: [
        { key: "Device",            val: "Cisco ASA Firewall" },
        { key: "SSH",               val: "Enabled" },
        { key: "Username",          val: "admin" },
        { key: "Password",          val: "Cisco123" },
        { key: "ACL",               val: "Configured" },
        { key: "NAT",               val: "Enabled (Inside → Outside PAT)" },
        { key: "Inside Interface",  val: "Security Level 100" },
        { key: "Outside Interface", val: "Security Level 0" }
      ],
      cli: `ciscoasa# show running-config
!
username admin password Cisco123
!
interface GigabitEthernet1/1
 nameif inside
 security-level 100
 ip address 192.168.100.1 255.255.255.0
!
interface GigabitEthernet1/2
 nameif outside
 security-level 0
 ip address 200.1.1.2 255.255.255.0
!
object network INSIDE-NET
 subnet 10.0.0.0 255.0.0.0
 nat (inside,outside) dynamic interface
!
ssh version 2`
    },

    /* ── ISP ROUTER ─────────────────────────────────────────────────── */
    'ISP Router': {
      title: "ISP Router — Internet Edge Gateway",
      badge: "WAN Provider · Internet Transit",
      table: [
        { key: "Role",            val: "Internet Edge Router" },
        { key: "Connected To",    val: "Cisco ASA Firewall (Outside Interface)" },
        { key: "ISP WAN IP",      val: "200.1.1.1" },
        { key: "Connectivity",    val: "Provides Global Internet Transit" }
      ],
      cli: `ISP-Router# show ip route
Gateway of last resort is not set

     200.1.1.0/24 is variably subnetted, 2 subnets
C    200.1.1.0/24 is directly connected, GigabitEthernet0/0`
    },

    /* ── DHCP SERVER (6 POOLS) ──────────────────────────────────────── */
    'DHCP Server': {
      title: "Central Enterprise DHCP Server",
      badge: "Centralized IP Leasing · 6 Pools",
      table: [
        { key: "Server IP",                  val: "10.10.40.10" },
        { key: "Status",                     val: "Online — Active" },
        { key: "Pool 1 — Admin",             val: "Network: 10.10.10.0/24 · GW: 10.10.10.1 · DNS: 10.10.40.20" },
        { key: "Pool 2 — HR",                val: "Network: 10.10.20.0/24 · GW: 10.10.20.1 · DNS: 10.10.40.20" },
        { key: "Pool 3 — IT",                val: "Network: 10.10.30.0/24 · GW: 10.10.30.1 · DNS: 10.10.40.20" },
        { key: "Pool 4 — WiFi",              val: "Network: 10.10.50.0/24 · GW: 10.10.50.1 · DNS: 10.10.40.20" },
        { key: "Pool 5 — BR1",               val: "Network: 192.168.1.0/24 · GW: 192.168.1.1 · DNS: 10.10.40.20" },
        { key: "Pool 6 — BR2",               val: "Network: 192.168.2.0/24 · GW: 192.168.2.1 · DNS: 10.10.40.20" }
      ],
      cli: `DHCP-Server# show ip dhcp pool

Pool Admin:
 Network: 10.10.10.0 /24
 Default-gateway: 10.10.10.1
 DNS: 10.10.40.20

Pool HR:
 Network: 10.10.20.0 /24
 Default-gateway: 10.10.20.1
 DNS: 10.10.40.20

Pool IT:
 Network: 10.10.30.0 /24
 Default-gateway: 10.10.30.1
 DNS: 10.10.40.20

Pool WiFi:
 Network: 10.10.50.0 /24
 Default-gateway: 10.10.50.1
 DNS: 10.10.40.20

Pool BR1:
 Network: 192.168.1.0 /24
 Default-gateway: 192.168.1.1
 DNS: 10.10.40.20

Pool BR2:
 Network: 192.168.2.0 /24
 Default-gateway: 192.168.2.1
 DNS: 10.10.40.20`
    },

    /* ── DNS SERVER ─────────────────────────────────────────────────── */
    'DNS Server': {
      title: "Enterprise DNS Server",
      badge: "Domain: company.local",
      table: [
        { key: "Server IP",                      val: "10.10.40.20" },
        { key: "DNS Zone",                        val: "company.local" },
        { key: "Record: dhcp.company.local",     val: "10.10.40.10" },
        { key: "Record: dns.company.local",      val: "10.10.40.20" },
        { key: "Record: www.company.local",      val: "10.10.40.30" },
        { key: "Record: ftp.company.local",      val: "10.10.40.40" }
      ],
      cli: `DNS-Server# show dns records

Zone: company.local
------------------------------------
Hostname               IP Address
dhcp.company.local     10.10.40.10
dns.company.local      10.10.40.20
www.company.local      10.10.40.30
ftp.company.local      10.10.40.40`
    },

    /* ── WEB SERVER ─────────────────────────────────────────────────── */
    'WEB Server': {
      title: "Enterprise Web Server",
      badge: "HTTP · Internal Corporate Website",
      table: [
        { key: "Server IP",    val: "10.10.40.30" },
        { key: "Protocol",     val: "HTTP (Port 80)" },
        { key: "Domain",       val: "www.company.local" },
        { key: "Purpose",      val: "Enterprise Internal Website" }
      ],
      cli: `WEB-Server# show http server
HTTP Server Status: Running
Port: 80
Domain: www.company.local
IP: 10.10.40.30`
    },

    /* ── FTP SERVER ─────────────────────────────────────────────────── */
    'FTP Server': {
      title: "Enterprise FTP Server",
      badge: "FTP · File & Configuration Storage",
      table: [
        { key: "Server IP",         val: "10.10.40.40" },
        { key: "Protocol",          val: "FTP (Port 21)" },
        { key: "Domain",            val: "ftp.company.local" },
        { key: "Configured User 1", val: "admin" },
        { key: "Configured User 2", val: "hr" },
        { key: "Configured User 3", val: "it" }
      ],
      cli: `FTP-Server# show ftp users
Username      Permission
admin         Read/Write
hr            Read/Write
it            Read/Write`
    },

    /* ── OSPF ───────────────────────────────────────────────────────── */
    'OSPF': {
      title: "OSPF Dynamic Routing — Area 0",
      badge: "OSPFv2 · Link-State · Area 0 Backbone",
      table: [
        { key: "Routing Protocol",        val: "OSPF (OSPFv2)" },
        { key: "Area",                    val: "Area 0 — Backbone" },
        { key: "Participating Routers",   val: "HQ-Core, HQ-R1, BR1-R1, BR2-R1" },
        { key: "HQ-R1 Router ID",         val: "3.3.3.3" },
        { key: "HQ-Core OSPF Neighbor",   val: "FULL" },
        { key: "BR1-R1 OSPF Neighbor",    val: "FULL" },
        { key: "BR2-R1 OSPF Neighbor",    val: "FULL" }
      ],
      cli: `HQ-R1# show ip ospf neighbor
Neighbor ID   Pri   State       Dead Time   Address       Interface
1.1.1.1         1   FULL/DR     00:00:37    10.10.60.2    Gig0/0/0
2.2.2.2         1   FULL/BDR    00:00:34    172.16.1.2    Gig0/0/1
4.4.4.4         1   FULL/DR     00:00:39    172.16.1.6    Gig0/0/2`
    },

    /* ── VLANs ──────────────────────────────────────────────────────── */
    'VLANs': {
      title: "VLAN Segmentation & Inter-VLAN Routing",
      badge: "VLANs 10 · 20 · 30 · 40 · 50",
      table: [
        { key: "VLAN 10 — Admin",   val: "Network: 10.10.10.0/24 · Gateway: 10.10.10.1" },
        { key: "VLAN 20 — HR",      val: "Network: 10.10.20.0/24 · Gateway: 10.10.20.1" },
        { key: "VLAN 30 — IT",      val: "Network: 10.10.30.0/24 · Gateway: 10.10.30.1" },
        { key: "VLAN 40 — Servers", val: "Network: 10.10.40.0/24 · Gateway: 10.10.40.1" },
        { key: "VLAN 50 — WiFi",    val: "Network: 10.10.50.0/24 · Gateway: 10.10.50.1" },
        { key: "Trunking",          val: "802.1Q — Fa0/2, Fa0/3, Fa0/4 (HQ-Core)" },
        { key: "Inter-VLAN Routing",val: "Enabled on HQ-Core (ip routing)" }
      ],
      cli: `HQ-Core# show interfaces trunk
Port      Mode    Encapsulation  Status    Native vlan
Fa0/2     on      802.1q         trunking  1
Fa0/3     on      802.1q         trunking  1
Fa0/4     on      802.1q         trunking  1

VLANs allowed on trunk: 10,20,30,40,50`
    },

    /* ── WIRELESS NETWORK ───────────────────────────────────────────── */
    'Wireless Network': {
      title: "Wireless Network — Enterprise Wi-Fi",
      badge: "VLAN 50 · DHCP Relay · BR2-R1",
      table: [
        { key: "Wireless VLAN",     val: "VLAN 50" },
        { key: "Wireless Gateway",  val: "192.168.50.1 (BR2-R1)" },
        { key: "DHCP Service",      val: "Provided by Central DHCP Server via DHCP Relay" },
        { key: "DHCP Relay Agent",  val: "BR2-R1 → 10.10.40.10" },
        { key: "DHCP Pool",         val: "WiFi Pool — 10.10.50.0/24" },
        { key: "Pool Gateway",      val: "10.10.50.1" }
      ],
      cli: `BR2-R1# show interface GigabitEthernet0/0/2
GigabitEthernet0/0/2 is up, line protocol is up
  Internet address is 192.168.50.1/24
  ip helper-address 10.10.40.10`
    }
  };

  /* --------------------------------------------------------------------------
     5. Universal Click Listener for Component Modals
     -------------------------------------------------------------------------- */
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalBody = document.getElementById('modalBody');

  function showComponentModal(key) {
    const data = projectDataset[key];
    if (!data) return;

    let rowsHtml = '';
    data.table.forEach(row => {
      rowsHtml += `
        <tr>
          <th>${row.key}</th>
          <td>${row.val}</td>
        </tr>
      `;
    });

    const contentHtml = `
      <div class="modal-tag">${data.badge}</div>
      <h2 style="font-size: 1.75rem; font-weight: 800; margin: 0.75rem 0 1rem 0; color: var(--text-main);">${data.title}</h2>
      
      <table class="modal-info-table">
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>

      <h4 style="font-size: 0.95rem; font-weight: 700; margin: 1.5rem 0 0.5rem 0; color: var(--text-main);">Packet Tracer Project Configuration CLI:</h4>
      <pre style="background: var(--code-bg); color: var(--code-text); padding: 1.25rem; border-radius: 10px; font-family: monospace; font-size: 0.85rem; overflow-x: auto; border: 1px solid var(--card-border);">${data.cli}</pre>
    `;

    modalBody.innerHTML = contentHtml;
    modalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Attach listener to any element with data-component
  document.querySelectorAll('[data-component]').forEach(elem => {
    elem.addEventListener('click', (e) => {
      e.stopPropagation();
      const compKey = elem.getAttribute('data-component');
      showComponentModal(compKey);
    });
  });

  // Attach lightbox listener to gallery photo cards
  function showGalleryImageModal(card) {
    const imgSrc = card.getAttribute('data-gallery-img');
    const title = card.getAttribute('data-gallery-title') || 'Packet Tracer Screenshot';
    const desc = card.getAttribute('data-gallery-desc') || '';

    const contentHtml = `
      <div class="modal-tag">Packet Tracer Screenshot</div>
      <h2 style="font-size: 1.5rem; font-weight: 800; margin: 0.75rem 0 1rem 0; color: var(--text-main);">${title}</h2>
      
      <div style="border-radius: 12px; overflow: hidden; border: 1px solid var(--card-border); margin-bottom: 1.25rem; background: #000; display: flex; align-items: center; justify-content: center; max-height: 60vh;">
        <img src="${imgSrc}" alt="${title}" style="max-width: 100%; max-height: 58vh; object-fit: contain;" />
      </div>

      <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.7; background: var(--bg-secondary); padding: 1rem 1.25rem; border-radius: 8px; border: 1px solid var(--card-border);">
        ${desc}
      </p>
    `;

    modalBody.innerHTML = contentHtml;
    modalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  document.querySelectorAll('[data-gallery-img]').forEach(card => {
    card.addEventListener('click', (e) => {
      e.stopPropagation();
      showGalleryImageModal(card);
    });
  });

  // Modal Controls
  function closeModal() {
    if (modalBackdrop) {
      modalBackdrop.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* --------------------------------------------------------------------------
     6. AI Analyzer Multi-Step Checklist Simulation
     -------------------------------------------------------------------------- */
  const uploadDropzone = document.getElementById('uploadDropzone');
  const uploadBtn = document.getElementById('uploadBtn');
  const sampleChips = document.querySelectorAll('.sample-chip');
  const checklistWrapper = document.getElementById('aiChecklistWrapper');
  const successBanner = document.getElementById('analysisSuccessBanner');
  const dynamicOutput = document.getElementById('dynamicDashboardOutput');
  const consoleLogs = document.getElementById('consoleLogs');

  const totalSteps = 11;

  if (uploadBtn) {
    uploadBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      runAIChecklistSimulation("HQ_Full_Enterprise_Config.cfg");
    });
  }

  sampleChips.forEach(chip => {
    chip.addEventListener('click', (e) => {
      e.stopPropagation();
      const fileName = chip.getAttribute('data-file');
      runAIChecklistSimulation(fileName);
    });
  });

  if (uploadDropzone) {
    uploadDropzone.addEventListener('click', (e) => {
      // Avoid triggering if clicking child button
      if (e.target.closest('#uploadBtn') || e.target.closest('.sample-chip')) return;
      runAIChecklistSimulation("Uploaded_Cisco_Config.cfg");
    });
  }

  function runAIChecklistSimulation(fileName) {
    successBanner.style.display = 'none';
    dynamicOutput.style.display = 'none';
    checklistWrapper.style.display = 'block';

    // Reset all checklist items
    for (let i = 0; i < totalSteps; i++) {
      const item = document.getElementById(`check-${i}`);
      if (item) {
        item.className = 'checklist-item';
        item.innerHTML = `⚪ ${getChecklistLabel(i)}`;
      }
    }

    let currentStep = 0;

    const interval = setInterval(() => {
      if (currentStep < totalSteps) {
        // Mark previous done
        if (currentStep > 0) {
          const prev = document.getElementById(`check-${currentStep - 1}`);
          if (prev) {
            prev.className = 'checklist-item done';
            prev.innerHTML = `✓ ${getChecklistLabel(currentStep - 1)}`;
          }
        }

        // Mark current active
        const curr = document.getElementById(`check-${currentStep}`);
        if (curr) {
          curr.className = 'checklist-item active';
          curr.innerHTML = `⏳ ${getChecklistLabel(currentStep)}...`;
        }

        appendConsoleLog(`Executing: ${getChecklistLabel(currentStep)}...`);
        currentStep++;
      } else {
        // Complete last item
        const last = document.getElementById(`check-${totalSteps - 1}`);
        if (last) {
          last.className = 'checklist-item done';
          last.innerHTML = `✓ ${getChecklistLabel(totalSteps - 1)}`;
        }

        clearInterval(interval);

        // Hide checklist after brief pause and show success
        setTimeout(() => {
          checklistWrapper.style.display = 'none';
          successBanner.style.display = 'block';
          successBanner.textContent = `✨ "Analysis Completed Successfully" - Config File: [${fileName}]`;
          
          dynamicOutput.style.display = 'flex';
          appendConsoleLog(`[OK] All 11 Analysis Checks Passed. Telemetry Ready.`);
          dynamicOutput.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 500);
      }
    }, 320);
  }

  function getChecklistLabel(index) {
    const labels = [
      "Executive Summary",
      "Network Health",
      "Device Inventory",
      "VLAN Summary",
      "Routing Analysis",
      "Security Analysis",
      "Firewall Analysis",
      "DHCP Analysis",
      "DNS Analysis",
      "Server Overview",
      "Recommendations"
    ];
    return labels[index] || "Processing";
  }

  function appendConsoleLog(message) {
    if (!consoleLogs) return;
    const div = document.createElement('div');
    div.className = 'log-entry';
    div.innerHTML = `<span class="cyan">[AI ENGINE]</span> ${message}`;
    consoleLogs.appendChild(div);
    consoleLogs.scrollTop = consoleLogs.scrollHeight;
  }

  /* --------------------------------------------------------------------------
     7. Contact Email Copy Button
     -------------------------------------------------------------------------- */
  const emailBtn = document.getElementById('emailBtn');
  const emailBtnText = document.getElementById('emailBtnText');

  if (emailBtn) {
    emailBtn.addEventListener('click', () => {
      const email = emailBtn.getAttribute('data-email');
      navigator.clipboard.writeText(email).then(() => {
        emailBtnText.textContent = "Email Copied! ✓";
        emailBtn.style.background = "var(--success-color)";
        emailBtn.style.color = "white";

        setTimeout(() => {
          emailBtnText.textContent = "Email Mahmoud";
          emailBtn.style.background = "";
          emailBtn.style.color = "";
        }, 2500);
      }).catch(() => {
        window.location.href = `mailto:${email}`;
      });
    });
  }

});
