/* EDIT THIS FILE to update the portfolio. Add or remove entries in the arrays below. */
window.PORTFOLIO = {
  person: {
    name: "Khalid Ebne Walid Sameer",
    shortName: "Khalid Ebne Walid Sameer",
    headline: "Junior Cloud Engineer Candidate | AWS Cloud Security Projects (3 of 6 Complete) | IT Support & QA Foundation | Dhaka, Bangladesh",
    targetRoles: "Junior Cloud Engineer, Cloud Support Associate, Technical Support Engineer, and Junior System Administrator",
    location: "Dhaka, Bangladesh",
    github: "https://github.com/KEWSameer",
    linkedin: "https://www.linkedin.com/in/khalid-ebne-walid-sameer/",
    intro: "Junior Cloud Engineer Candidate | AWS Cloud Security Projects (3 of 6 Complete) | IT Support & QA Foundation | Dhaka, Bangladesh. I build and document secure AWS labs, backed by hands-on IT support, quality analysis, systems, and networking experience.",
    aboutLead: "I’m a Junior Cloud Engineer candidate building practical AWS cloud security skills on an IT support and QA foundation.",
    aboutDetail: "At ASL BPO, I progressed from Customer Care Representative to Quality Analyst, analyzing support patterns and 155 IT escalations to improve troubleshooting and customer outcomes. My current focus is AWS cloud security: secure VPC design, IAM, private S3 hosting with CloudFront Origin Access Control, monitoring, and documented hands-on labs. I’m targeting Junior Cloud Engineer, Cloud Support Associate, Technical Support Engineer, and Junior System Administrator roles. Education: Computer Science and Engineering studies at City University, 2021–2023 (incomplete); HSC in Science, 2021."
  },
  highlights: [
    { value: "3 of 6", label: "AWS cloud security projects complete" },
    { value: "155", label: "IT escalations analyzed" },
    { value: "~17%", label: "CSAT improvement" },
    { value: "~5%", label: "Agent mistake rate" }
  ],
  experience: [
    {
      role: "Quality Analyst",
      company: "ASL BPO",
      period: "Mar 2025 — Present",
      type: "Quality assurance",
      description: "Audit support conversations, coach agents with structured feedback, and analyze KPI and error patterns to guide improvement. Contributed to an approximately 17% CSAT improvement and helped reduce agent mistakes to approximately 5%. Analyzed 155 IT escalations and grouped recurring issues into practical troubleshooting guidance."
    },
    {
      role: "Customer Care Representative",
      company: "ASL BPO",
      period: "Sep 2023 — Feb 2025",
      type: "Customer support",
      description: "Supported customers across phone, email, and live chat, maintained accurate records, and escalated technical issues with clear documentation. Built the IT support and customer-experience foundation that now informs my cloud support and troubleshooting work."
    }
  ],
  projects: [
    {
      title: "Project 3 — AWS Secure VPC Lab",
      type: "AWS cloud security",
      description: "Secure AWS VPC lab covering public and private subnet design, NAT, security groups, network ACLs, SSM-based access, and VPC Flow Logs for network visibility and troubleshooting.",
      tags: ["AWS VPC", "NAT", "Security Groups", "NACLs", "SSM", "Flow Logs"],
      url: "https://github.com/KEWSameer/AWS-Secure-VPC-Lab",
      linkLabel: "View repository"
    },
    {
      title: "Project 2 — AWS IAM Security Lab",
      type: "AWS identity security",
      description: "AWS IAM security lab covering users, groups, policies, MFA, least-privilege access, and automation with Python and boto3, with CloudTrail and CloudWatch supporting visibility.",
      tags: ["AWS IAM", "MFA", "boto3", "CloudTrail", "CloudWatch"],
      url: "https://github.com/KEWSameer/AWS-IAM-Security-Lab",
      linkLabel: "View repository"
    },
    {
      title: "Project 1 — Secure Static Portfolio on S3 + CloudFront OAC",
      type: "AWS secure hosting",
      description: "Secure static portfolio hosting using a private Amazon S3 origin protected by CloudFront Origin Access Control (OAC), so content is delivered through CloudFront without public S3 access.",
      tags: ["Amazon S3", "CloudFront", "Origin Access Control"],
      url: "https://github.com/KEWSameer/Static-Portfolio-Hosting-inside-AWS",
      linkLabel: "View repository"
    },
    {
      title: "IT Escalation Analysis",
      type: "Support analysis",
      description: "Analysis of 155 IT escalations, grouping recurring issues into practical troubleshooting guides to help resolve repeat problems more consistently.",
      tags: ["Escalation Analysis", "Troubleshooting", "Documentation"],
      url: "https://github.com/KEWSameer/IT-escalation-Analysis",
      linkLabel: "View repository"
    },
    {
      title: "Windows Server & Active Directory Lab",
      type: "Systems administration",
      description: "Windows Server lab with Active Directory, DNS, organizational units, users, groups, Group Policy, account policies, NTFS permissions, and SMB shares.",
      tags: ["Windows Server", "Active Directory", "Group Policy"],
      url: "https://github.com/KEWSameer/Windows-Server-Lab",
      linkLabel: "View repository"
    },
    {
      title: "Ubuntu Server Hardening Lab",
      type: "Linux security",
      description: "Ubuntu hardening practice covering SSH key login, disabling root and password login, UFW, Fail2ban, and unattended updates.",
      tags: ["Ubuntu", "SSH", "UFW", "Fail2ban"],
      url: "https://github.com/KEWSameer/Ubuntu-Server-Hardening-Lab",
      linkLabel: "View repository"
    },
    {
      title: "Wireshark Analysis Lab",
      type: "Network analysis",
      description: "Packet-capture analysis comparing HTTP and HTTPS traffic, examining TLS handshake visibility, and tracing suspicious host activity with protocol filters.",
      tags: ["Wireshark", "TLS", "PCAP"],
      url: "https://github.com/KEWSameer/Wireshark-Analysis",
      linkLabel: "View repository"
    },
    {
      title: "Inter-VLAN Routing & ACL",
      type: "Networking",
      description: "Cisco Packet Tracer office network with department VLANs, router-on-a-stick inter-VLAN routing, and ACL-based traffic control between departments.",
      tags: ["Cisco Packet Tracer", "VLAN", "ACL"],
      url: "https://github.com/KEWSameer/Inter-VLAN-Routing-and-ACL-in-Cisco-Packet-Tracer",
      linkLabel: "View repository"
    }
  ],
  skills: [
    { title: "AWS cloud security", items: "VPC · NAT · Security Groups · NACLs · SSM · VPC Flow Logs · IAM · MFA · boto3 · S3 · CloudFront · Origin Access Control · CloudTrail · CloudWatch" },
    { title: "Systems", items: "Windows Server · Active Directory · Group Policy · Ubuntu Server hardening · SSH · UFW · Fail2ban" },
    { title: "Networking", items: "TCP/IP · DNS · VLANs · Inter-VLAN routing · ACLs · Wireshark · Packet analysis" },
    { title: "Data & support tools", items: "Python · Pandas · Google Sheets · Google Apps Script · Intercom · Slack · Escalation analysis · QA auditing · Troubleshooting documentation" },
    { title: "Target roles", items: "Junior Cloud Engineer · Cloud Support Associate · Technical Support Engineer · Junior System Administrator" },
    { title: "Education", items: "Computer Science and Engineering, City University, 2021–2023 (incomplete) · HSC in Science, 2021" }
  ]
};
