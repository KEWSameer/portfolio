/* EDIT THIS FILE to update the portfolio. Add or remove entries in the arrays below. */
window.PORTFOLIO = {
  person: {
    name: "Khalid Ebne Walid Sameer",
    shortName: "Khalid Sameer",
    location: "Savar, Dhaka, Bangladesh",
    email: "hksameer990@gmail.com",
    phone: "+880 14105 68455",
    github: "https://github.com/KEWSameer",
    intro: "I work at the intersection of IT support and operations—turning confusing issues into clear next steps, useful documentation, and better customer experiences.",
    aboutLead: "I’m an IT support professional with a quality-analyst’s eye for patterns and a hands-on learner’s curiosity.",
    aboutDetail: "In high-volume BPO operations, I’ve handled customer inquiries, reviewed support conversations, and analyzed recurring escalations across VPN, AWS WorkSpaces, Intercom, Backoffice, and login issues. Outside work, I build practical labs in Windows Server, Linux, networking, and Wireshark—and document what I learn so the next fix is easier."
  },
  highlights: [
    { value: "155", label: "IT escalations analyzed" },
    { value: "5%", label: "Agent error rate achieved" },
    { value: "175+", label: "Inquiries handled daily" },
    { value: "20%", label: "Lower customer wait time" }
  ],
  experience: [
    {
      role: "Quality Analyst",
      company: "ASL BPO · Uttara, Dhaka",
      period: "Mar 2025 — Present",
      type: "Support operations",
      description: "Analyzed 155 IT escalations across three months and grouped recurring issues into practical troubleshooting guides. Audit chat, email, and ticket responses; coach agents with structured feedback; and use KPI and error patterns to guide improvement. Helped reduce agent errors to 5% with an audit system and analysis."
    },
    {
      role: "Customer Care Representative",
      company: "ASL BPO · Uttara, Dhaka",
      period: "Sep 2023 — Feb 2025",
      type: "Customer support",
      description: "Resolved 175+ inquiries per day across phone, email, and live chat while maintaining CRM records and working toward FCR and CSAT targets. Helped reduce customer wait time by 20% through efficient inquiry handling, and escalated technical issues with clear documentation."
    }
  ],
  projects: [
    {
      title: "IT Escalation Analysis",
      type: "Support documentation",
      description: "Troubleshooting guides based on 155 real escalations over three months. Covers VPN, AWS WorkSpaces, Intercom, Backoffice, and login issues to help agents resolve repeat problems at first contact.",
      tags: ["IT Support", "Knowledge Base", "Troubleshooting"],
      url: "https://github.com/KEWSameer/IT-escalation-Analysis",
      linkLabel: "View repository"
    },
    {
      title: "Windows Server 2022 Active Directory Lab",
      type: "Systems administration",
      description: "A VMware home lab with a domain controller and Windows 11 client. Configured DNS, OUs, users, groups, Group Policy, lockout policies, NTFS permissions, and SMB shares; includes PowerShell scripts.",
      tags: ["Windows Server", "Active Directory", "PowerShell"],
      url: "https://github.com/KEWSameer/Windows-Server-Lab",
      linkLabel: "View repository"
    },
    {
      title: "Ubuntu Server Hardening Lab",
      type: "Linux security",
      description: "Practiced SSH key login, disabled root and password login, configured UFW and Fail2ban, and enabled unattended updates. Lynis hardening index improved from 61 to 66.",
      tags: ["Ubuntu", "SSH", "UFW", "Fail2ban"],
      url: "https://github.com/KEWSameer/Ubuntu-Server-Hardening-Lab",
      linkLabel: "View repository"
    },
    {
      title: "Inter-VLAN Routing & ACL",
      type: "Networking",
      description: "Cisco Packet Tracer office network with Sales, Dev, and HR VLANs, router-on-a-stick inter-VLAN routing, and an ACL that blocks Sales from reaching HR.",
      tags: ["Cisco Packet Tracer", "VLAN", "ACL"],
      url: "https://github.com/KEWSameer/Inter-VLAN-Routing-and-ACL-in-Cisco-Packet-Tracer",
      linkLabel: "View repository"
    },
    {
      title: "Wireshark Analysis Lab",
      type: "Network analysis",
      description: "Compared HTTP and HTTPS traffic, explored what a TLS handshake exposes, and traced a sample infected Windows host in a malware PCAP using protocol filters.",
      tags: ["Wireshark", "TLS", "PCAP"],
      url: "https://github.com/KEWSameer/Wireshark-Analysis",
      linkLabel: "View repository"
    }
  ],
  skills: [
    { title: "IT support", items: "Ticket triage · Escalation handling · VPN · AWS WorkSpaces · Account & login issues · Intercom · Backoffice · CRM · Knowledge base writing · FCR · CSAT" },
    { title: "Systems", items: "Windows 11 · Windows Server 2022 · Active Directory · Group Policy · NTFS · SMB shares · Ubuntu Server · Linux command line" },
    { title: "Networking", items: "TCP/IP · IPv4 · DNS · VLANs · 802.1Q trunking · Inter-VLAN routing · ACLs · SSH" },
    { title: "Tools", items: "PowerShell · Bash · Wireshark · Cisco Packet Tracer · VMware Workstation · VirtualBox · UFW · Fail2ban · Lynis · Microsoft Office" }
  ]
};
