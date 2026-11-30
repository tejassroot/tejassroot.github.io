import type {
  StatItem,
  ExperienceRole,
  SkillCategory,
  ProjectItem,
  MethodologyStep,
  HallOfFameCompany,
  CertificationItem,
  EducationItem,
  HonorItem,
} from '../types';

export const personalInfo = {
  name: 'Tejas Thorat',
  title: 'Penetration Tester | Web, API, Network and Cloud Security',
  tagline: 'Security-focused penetration tester specializing in web applications, APIs, enterprise networks, cloud security, reconnaissance, and manual vulnerability research.',
  location: 'Aurangabad, Maharashtra, India',
  email: 'thorattejas45@gmail.com',
  phone: '+91-9322480901',
  linkedin: 'https://www.linkedin.com/in/tejas-thorat-542533253/',
  github: 'https://github.com/tejassroot',
  status: 'Open to Cybersecurity Opportunities',
  about:
    'Penetration Tester with hands-on experience in security assessments of web applications, APIs, and networks. Skilled in manual vulnerability discovery, authentication and authorization testing, attack surface mapping, and business logic testing. Validates vulnerabilities and writes clear remediation guidance.',
  terminalDefaults: {
    whoami: 'tejas-thorat',
    focus: 'Web Security | API Security | Network Security | Cloud Security',
    methodology: 'Manual Testing | Reconnaissance | Business Logic | CVSS',
    status: 'Open to Cybersecurity Opportunities',
    contact: 'thorattejas45@gmail.com | +91-9322480901',
  },
};

export const statsData: StatItem[] = [
  {
    value: '10+',
    label: 'Web Applications Assessed',
    sublabel: 'Comprehensive client & internal VAPT',
    iconName: 'Globe',
  },
  {
    value: '20+',
    label: 'Vulnerabilities Discovered & Verified',
    sublabel: 'OWASP Top 10, BAC, API flaws with zero FP',
    iconName: 'ShieldAlert',
  },
  {
    value: '15+',
    label: 'Bug Bounty Targets Tested',
    sublabel: 'HackerOne & Bugcrowd authorized scopes',
    iconName: 'Target',
  },
  {
    value: '10+',
    label: 'VAPT Reports Authored',
    sublabel: 'Executive summaries & reproducible PoCs',
    iconName: 'FileText',
  },
  {
    value: '100,000+',
    label: 'Network Packets Analyzed',
    sublabel: 'Deep PCAP dissection via Wireshark',
    iconName: 'Activity',
  },
];

export const experienceData: ExperienceRole[] = [
  {
    role: 'Cyber Security Analyst Intern',
    company: 'Rudra Tech Services',
    period: 'March 2026 – September 2026',
    location: 'Aurangabad, India',
    type: 'Internship',
    achievements: [
      'Performed Vulnerability Assessment and Penetration Testing (VAPT) on 10+ web applications and internal network environments for client engagements.',
      'Identified and validated 20+ vulnerabilities, including Broken Access Control, IDOR, and API authorization bypasses, mapped to OWASP Top 10 categories.',
      'Analyzed network traffic with Wireshark on wired and wireless infrastructure to find security weaknesses and give remediation guidance to engineering teams.',
      'Wrote 10+ VAPT reports with reproducible PoC steps, CVSS-based risk ratings, and remediation guidance for faster client triage.',
      'Named Intern of the Month (June 2026) for technical contribution and reporting quality.',
    ],
    skills: [
      'VAPT',
      'OWASP Top 10',
      'Broken Access Control',
      'IDOR',
      'API Security',
      'Wireshark',
      'Network Penetration Testing',
      'CVSS',
      'Technical Reporting',
      'Remediation Guidance',
    ],
  },
  {
    role: 'Bug Bounty Hunter',
    company: 'Bugcrowd and HackerOne',
    period: 'September 2025 – Present',
    location: 'Remote',
    type: 'Independent / Freelance',
    achievements: [
      'Ran independent web and API security assessments across 15+ authorized bug bounty program scopes.',
      'Reported 10+ validated medium and high severity vulnerabilities, including Broken Access Control, BOLA/IDOR, authentication weaknesses, and business logic flaws.',
      'Built non-destructive, reproducible PoCs and developer-focused remediation guidance, in line with responsible disclosure policies.',
    ],
    skills: [
      'HackerOne',
      'Bugcrowd',
      'Broken Access Control',
      'BOLA / IDOR',
      'Authentication Testing',
      'Business Logic Testing',
      'Attack Surface Mapping',
      'Responsible Disclosure',
      'Burp Suite Pro',
      'Manual Validation',
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: 'Web & API Security',
    id: 'web-api',
    iconName: 'ShieldCheck',
    description: 'Manual and structured testing of modern web services, REST/GraphQL APIs, and auth architectures.',
    skills: [
      { name: 'Web Application Penetration Testing', highlight: true },
      { name: 'API Security Testing', highlight: true },
      { name: 'OWASP Top 10', highlight: true },
      { name: 'Broken Access Control (BAC)', highlight: true },
      { name: 'BOLA / IDOR Testing', highlight: true },
      { name: 'Business Logic Testing', highlight: true },
      { name: 'Authentication & Authorization Testing', highlight: false },
      { name: 'OWASP Testing Guide', highlight: false },
    ],
  },
  {
    title: 'Network & Cloud Security',
    id: 'network',
    iconName: 'Network',
    description: 'Auditing enterprise network infrastructure, cloud perimeters, Active Directory, and wireless protocols.',
    skills: [
      { name: 'Network Penetration Testing', highlight: true },
      { name: 'Cloud Security Testing (AWS, Azure)', highlight: true },
      { name: 'Active Directory Attacks', highlight: true },
      { name: 'Red Teaming', highlight: true },
      { name: 'Vulnerability Assessment', highlight: true },
      { name: 'Packet Analysis (Wireshark)', highlight: true },
      { name: 'MITRE ATT&CK', highlight: false },
      { name: 'CVSS Risk Scoring', highlight: false },
    ],
  },
  {
    title: 'Reconnaissance & OSINT',
    id: 'recon',
    iconName: 'Radar',
    description: 'Systematic external footprinting, asset discovery, endpoint mining, and secret extraction.',
    skills: [
      { name: 'Attack Surface Mapping', highlight: true },
      { name: 'Subdomain Enumeration', highlight: true },
      { name: 'Endpoint Discovery', highlight: true },
      { name: 'JavaScript Analysis & Route Mining', highlight: true },
      { name: 'Secret & Token Hunting', highlight: true },
      { name: 'API Discovery', highlight: false },
    ],
  },
  {
    title: 'Security Tools',
    id: 'tools',
    iconName: 'Wrench',
    description: 'Industry-standard penetration testing suites, automated fuzzers, and network scanners.',
    skills: [
      { name: 'Burp Suite Pro', highlight: true },
      { name: 'Nmap', highlight: true },
      { name: 'Wireshark', highlight: true },
      { name: 'Metasploit', highlight: true },
      { name: 'ffuf & gobuster', highlight: true },
      { name: 'sqlmap', highlight: true },
      { name: 'Nessus & OpenVAS', highlight: false },
      { name: 'Kali Linux', highlight: true },
      { name: 'Subfinder & Httpx', highlight: false },
    ],
  },
  {
    title: 'Languages & Scripting',
    id: 'programming',
    iconName: 'TerminalSquare',
    description: 'Custom offensive tooling, asynchronous scripting, protocol automation, and systems.',
    skills: [
      { name: 'Python', highlight: true },
      { name: 'Bash Scripting', highlight: true },
      { name: 'Linux CLI (Kali / Debian)', highlight: true },
      { name: 'Asyncio', highlight: true },
      { name: 'Regex Pattern Matching', highlight: false },
      { name: 'REST APIs', highlight: true },
    ],
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: 'reconautomator',
    name: 'ReconAutomator',
    tagline: 'Multi-Stage External Attack-Surface Pipeline',
    description:
      'An automated multi-stage reconnaissance framework designed to accelerate external attack-surface discovery and security testing.',
    stack: ['Bash', 'Python', 'Subfinder', 'Dnsx', 'Httpx', 'Katana', 'Naabu'],
    highlights: [
      'Reduced external attack-surface mapping time by 60%.',
      'Automated extraction and classification of 200+ REST and GraphQL endpoints.',
      'Identified exposed API credentials and misconfigurations during authorized reconnaissance.',
      'Combines passive/active subdomain discovery, DNS resolution, HTTP probing, crawling, port discovery, and structured endpoint extraction.',
    ],
    githubUrl: 'https://github.com/tejassroot',
    cliCommand: './recon.sh -d target.com -o results/ --full-pipeline',
    cliOutput: [
      '[+] [STAGE 1] Running Subfinder + Dnsx passive & active enum...',
      '[+] Found 142 distinct live subdomains (resolved in 4.2s)',
      '[+] [STAGE 2] Probing HTTP services via Httpx (Tech: Nginx, Node.js, Spring)',
      '[+] [STAGE 3] Crawling endpoints via Katana & Naabu port sweep...',
      '[+] Extracted 218 API endpoints (GraphQL introspection enabled on /v1/gql)',
      '[✓] Recon pipeline complete. Results indexed in structured output.',
    ],
    metrics: [
      { label: 'Time Reduction', value: '60%' },
      { label: 'Endpoints Extracted', value: '200+' },
      { label: 'Workflow Stages', value: '6 Phases' },
    ],
  },
  {
    id: 'jsfinder',
    name: 'JSFinder',
    tagline: 'Asynchronous JavaScript Asset & Endpoint Miner',
    description:
      'A modular CLI tool for analyzing JavaScript assets and discovering hidden application routes and source maps.',
    stack: ['Python', 'Asyncio', 'Regex', 'REST APIs'],
    highlights: [
      'Parses 500+ JavaScript files per run with asynchronous high-concurrency fetching.',
      'Extracts hidden application routes, API endpoints, and sensitive parameter references.',
      'Identifies unbundled source maps (.map files) and potentially interesting internal resources.',
      'Supports deep crawling across 50+ subdomains simultaneously.',
      'Implements dynamic rate limiting and respectful concurrency thresholds.',
      'Includes built-in scope guardrails to prevent out-of-scope network requests.',
    ],
    githubUrl: 'https://github.com/tejassroot',
    cliCommand: 'python jsfinder.py -u https://target.com -c 20 --extract-maps',
    cliOutput: [
      '[+] [JSFinder v2.1] Initializing async workers (Concurrency: 20)...',
      '[+] Discovered 512 JS script tags across target domains',
      '[+] Parsing AST & Regex route tables...',
      '[+] Found 3 exposed .map source files in /static/chunks/',
      '[+] Discovered 87 unpublished internal endpoints (e.g. /api/internal/v2/tenant)',
      '[✓] Audit log saved to output/endpoints.json',
    ],
    metrics: [
      { label: 'JS Files / Run', value: '500+' },
      { label: 'Subdomains Crawled', value: '50+' },
      { label: 'Async Engine', value: 'Python 3.12' },
    ],
  },
];

export const methodologyData: MethodologyStep[] = [
  {
    step: '01',
    title: 'Scope & Authorization',
    summary: 'Define clear target boundaries, rules of engagement, and authorization gates.',
    details: [
      'Verify written permission and explicit rules of engagement.',
      'Establish in-scope domains, IP ranges, APIs, and prohibited exclusions.',
      'Ensure safe testing boundaries to eliminate any risk of service disruption.',
    ],
    deliverable: 'Approved RoE & Target Boundary Manifest',
    icon: 'Shield',
  },
  {
    step: '02',
    title: 'Reconnaissance',
    summary: 'Systematically map the full external digital footprint.',
    details: [
      'Map domains, subdomains, DNS records, and open network ports.',
      'Profile running server technologies, web frameworks, and CMS engines.',
      'Mine JavaScript assets, exposed APIs, and public infrastructure records.',
    ],
    deliverable: 'Comprehensive Asset & Subdomain Matrix',
    icon: 'Radar',
  },
  {
    step: '03',
    title: 'Attack Surface Analysis',
    summary: 'Catalog all interactive interfaces and trust boundaries.',
    details: [
      'Map all HTTP/REST/GraphQL endpoints and query parameters.',
      'Identify role matrices (Admin, Manager, User, Anonymous).',
      'Analyze trust boundaries, state transitions, and session tokens.',
    ],
    deliverable: 'Endpoint & Authorization Mapping Graph',
    icon: 'Layers',
  },
  {
    step: '04',
    title: 'Manual Penetration Testing',
    summary: 'Perform rigorous human-led vulnerability verification.',
    details: [
      'Deep manual testing for Broken Access Control (BAC) and BOLA/IDOR.',
      'Evaluate authentication bypasses, session management, and JWTs.',
      'Probe business logic flaws, price/quantity tampering, and race conditions.',
      'Test API authorization drift and unhandled error boundaries.',
    ],
    deliverable: 'Raw Validated Vulnerability Findings',
    icon: 'Terminal',
  },
  {
    step: '05',
    title: 'Validation & PoC Crafting',
    summary: 'Reproduce findings manually and eliminate all false positives.',
    details: [
      'Develop step-by-step reproducible Proof of Concept (PoC) scripts or curl requests.',
      'Strict zero-false-positive standard: verify real exploitation viability.',
      'Ensure zero destructive commands and protect system integrity.',
    ],
    deliverable: 'Clean, Reproducible PoC Evidence Artifacts',
    icon: 'CheckCircle2',
  },
  {
    step: '06',
    title: 'Business Impact Assessment',
    summary: 'Evaluate real-world risk, blast radius, and data exposure.',
    details: [
      'Calculate realistic security impact on confidentiality, integrity, and availability.',
      'Map exploit paths to real-world business risks and regulatory consequences.',
      'Prioritize findings based on actual exploitability rather than theoretical scoring.',
    ],
    deliverable: 'Risk & Impact Severity Matrix',
    icon: 'Flame',
  },
  {
    step: '07',
    title: 'Remediation & Reporting',
    summary: 'Produce executive summaries and developer-ready fix instructions.',
    details: [
      'Author structured VAPT reports with executive and technical sections.',
      'Provide clear, code-level remediation guidance and configuration hardening.',
      'Collaborate with developers during re-testing and verification cycles.',
    ],
    deliverable: 'Actionable VAPT Report & Retest Signoff',
    icon: 'FileCheck',
  },
];

export const hallOfFameData: HallOfFameCompany[] = [
  {
    name: 'Microsoft',
    domain: 'microsoft.com',
    category: 'Enterprise Tech',
    description: 'Microsoft MSRC Special Mentions (July 2026) for responsible vulnerability disclosure in Microsoft online services.',
    verified: true,
    type: 'Responsible Disclosure',
  },
  {
    name: 'Bosch',
    domain: 'bosch.com',
    category: 'Industrial & IoT',
    description: 'Recognized for identifying and safely reporting security weaknesses in web assets.',
    verified: true,
    type: 'VDP',
  },
  {
    name: 'TU Delft',
    domain: 'tudelft.nl',
    category: 'Higher Education / Research',
    description: 'Hall of Fame acknowledgment for responsible security disclosure.',
    verified: true,
    type: 'Responsible Disclosure',
  },
  {
    name: "Victoria's Secret",
    domain: 'victoriassecret.com',
    category: 'E-Commerce / Retail',
    description: 'Security acknowledgment for web application vulnerability reporting.',
    verified: true,
    type: 'Bug Bounty',
  },
  {
    name: 'Adore Me',
    domain: 'adoreme.com',
    category: 'E-Commerce / Consumer',
    description: 'Recognized in security Hall of Fame for valid vulnerability findings.',
    verified: true,
    type: 'Bug Bounty',
  },
  {
    name: "Dick's Sporting Goods",
    domain: 'dickssportinggoods.com',
    category: 'Retail & Consumer',
    description: 'Responsible disclosure recognition for identifying online platform vulnerabilities.',
    verified: true,
    type: 'VDP',
  },
  {
    name: 'Genius',
    domain: 'genius.com',
    category: 'Media & Web Platform',
    description: 'Security acknowledgment for reporting web security weaknesses.',
    verified: true,
    type: 'Responsible Disclosure',
  },
];

export const certificationsData: CertificationItem[] = [
  {
    title: 'Certified Red Team Analyst (CRTA)',
    issuer: 'CyberWarFare Labs',
    date: 'Pursuing (2026-2027)',
    status: 'In Progress',
    description:
      'Active Directory attacks, privilege escalation, Kerberoasting, AS-REP roasting, ACL abuse, and lateral movement.',
    badgeCode: 'CRTA-CANDIDATE',
  },
  {
    title: 'Multi-Cloud Red Team Analyst (MCRTA)',
    issuer: 'CyberWarFare Labs',
    date: '2026',
    status: 'Completed',
    description:
      'Cloud red teaming across AWS, Azure, and GCP; IAM privilege escalation, metadata exploitation, and cloud post-exploitation.',
    badgeCode: 'MCRTA-2026',
  },
  {
    title: 'Certified Cyber Security Analyst (C3SA)',
    issuer: 'CyberWarFare Labs',
    date: 'October 2026',
    status: 'Completed',
    description:
      'Mastery of foundational cybersecurity domains including network security, web exploitation, cloud fundamentals, vulnerability analysis, and SOC/log monitoring.',
    badgeCode: 'C3SA-2026',
  },
  {
    title: 'IBM Cybersecurity Fundamentals',
    issuer: 'IBM',
    date: 'June 2026',
    status: 'Completed',
    description:
      'Core principles of information security, threat intelligence, network defense, incident response, and security architecture.',
    badgeCode: 'IBM-CYBER-2026',
  },
  {
    title: 'Cisco Ethical Hacker',
    issuer: 'Cisco Networking Academy',
    date: 'May 2026',
    status: 'Completed',
    description:
      'Offensive security techniques, network penetration testing, perimeter assessment, reconnaissance, and defense auditing.',
    badgeCode: 'CISCO-EH-2026',
  },
];

export const honorsData: HonorItem[] = [
  {
    title: '1st Place (183 points) — MGM_SOET CTF',
    organization: 'MGM_SOET & Rudra Tech Services',
    date: '2026',
    category: 'CTF CHAMPION',
    description:
      'Secured 1st place with 183 points in the MGM_SOET Capture The Flag cybersecurity competition, organized in collaboration with Rudra Tech Services.',
    highlights: [
      'Scored 183 points across web exploitation, network analysis, cryptography, and reverse engineering.',
      'Demonstrated high-speed manual exploitation of access control and service vulnerabilities.',
    ],
  },
  {
    title: 'Microsoft MSRC Special Mentions',
    organization: 'Microsoft Security Response Center',
    date: 'July 2026',
    category: 'VULNERABILITY RESEARCH',
    description:
      'Recognized with Microsoft MSRC Special Mentions 2026 for impactful vulnerability discovery in Microsoft online services.',
    highlights: [
      'Discovered and responsibly reported security weaknesses in Microsoft enterprise web services.',
      'Authored reproducible proof-of-concept reports enabling rapid mitigation.',
    ],
  },
  {
    title: 'Intern of the Month (June 2026)',
    organization: 'Rudra Tech Services',
    date: 'June 2026',
    category: 'TECHNICAL EXCELLENCE',
    description:
      'Awarded Intern of the Month at Rudra Tech Services for technical contribution, zero-false-positive VAPT discovery, and reporting quality.',
    highlights: [
      'Demonstrated superior manual testing methodology across critical client web applications and networks.',
      'Authored 10+ high-clarity VAPT reports with CVSS risk scoring resulting in rapid remediation.',
      'Identified complex Broken Access Control and API authorization bypasses that evaded automated scans.',
    ],
  },
];

export const educationData: EducationItem[] = [
  {
    degree: 'PG Diploma in Digital and Cyber Forensics (Pursuing)',
    institution: 'Government Institute of Forensic Science, Aurangabad',
    period: 'July 2026 – 2027',
    location: 'Aurangabad, Maharashtra, India',
    details:
      'Postgraduate specialization in digital forensics, disk and memory acquisition, incident response, network packet forensics, and cyber law.',
  },
  {
    degree: 'Bachelor of Science in Computer Science (Grade: A+)',
    institution: 'Dr. Babasaheb Ambedkar Marathwada University',
    period: 'June 2022 – January 2026',
    location: 'Aurangabad, Maharashtra, India',
    details:
      'Graduated with Grade A+. Core coursework in Operating Systems, Computer Networks, Data Structures, Algorithms, Cryptography, and Network Security.',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Vivekanand Arts, Sardar Dalip Singh Commerce and Science College',
    period: 'Completed 2022',
    location: 'Maharashtra, India',
    details: 'Focus on Science, Mathematics, and Computer Science fundamentals.',
  },
];
