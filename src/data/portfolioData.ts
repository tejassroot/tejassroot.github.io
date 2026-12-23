import type {
  AchievementItem,
  ExpertiseCategory,
  ToolItem,
  ExperienceItem,
  CertificationItem,
  EducationItem,
  ResearchItem,
} from '../types';

export const personalInfo = {
  logo: 'TT/',
  name: 'TEJAS THORAT',
  displayName: 'Tejas Thorat',
  role: 'PENETRATION TESTER / SECURITY RESEARCHER',
  headlineTop: 'Offensive Security.',
  headlineBottom: 'Defensive Impact.',
  intro:
    'I am a Penetration Tester with hands-on experience in web, API, and cloud security. My work has been recognized by Microsoft MSRC. I use Burp Suite and Kali Linux for manual testing and write reports that are easy to read and easy to act on.',
  aboutSummary:
    'An offensive security professional dedicated to identifying, validating, and responsibly reporting real-world security vulnerabilities across web applications, APIs, and cloud environments.',
  aboutPillars: [
    'Manual Penetration Testing',
    'Web Application Security',
    'API Security',
    'Cloud Security',
    'Vulnerability Research',
    'Responsible Disclosure',
    'Security Reporting',
  ],
  location: 'Aurangabad, Maharashtra, India',
  availability: 'Open to on-site, hybrid and remote roles',
  email: 'thorattejas45@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tejas-thorat-542533253/',
  github: 'https://github.com/tejassroot',
  resumeUrl: './Tejas_Thorat_Resume.pdf',
  typingRoles: [
    'Web Application Penetration Testing',
    'API & Authorization Security',
    'Cloud Attack Surface Assessment',
    'Manual Vulnerability Research',
    'Actionable Security Reporting',
  ],
};

export const achievementsData: AchievementItem[] = [
  {
    id: 'msrc',
    title: 'Microsoft MSRC',
    highlight: 'Special Mentions 2026',
    subtitle: 'Recognition from Microsoft Security Response Center.',
    badge: 'FEATURED RECOGNITION',
    featured: true,
    counterTarget: 2026,
    iconName: 'ShieldCheck',
  },
  {
    id: 'zot',
    title: 'ZOT Security Advisory',
    highlight: 'Credited Reporter',
    subtitle: 'Vulnerability patched in version 2.1.22.',
    badge: 'SECURITY ADVISORY',
    iconName: 'FileWarning',
  },
  {
    id: 'ctf',
    title: 'MGM_SOET Capture The Flag',
    highlight: '1st Place',
    subtitle: '183 points across offensive security challenges.',
    badge: '1ST PLACE • 183 PTS',
    counterTarget: 183,
    counterSuffix: ' pts',
    iconName: 'Trophy',
  },
  {
    id: 'rudra',
    title: 'Rudra Tech Services',
    highlight: 'Intern of the Month',
    subtitle: 'June 2026 — VAPT & reporting excellence.',
    badge: 'JUNE 2026',
    iconName: 'Award',
  },
];

export const expertiseData: ExpertiseCategory[] = [
  {
    id: 'web',
    title: 'Web Application Security',
    summary: 'Deep manual testing of browser-facing applications, session architectures, and business workflows.',
    iconName: 'Globe',
    items: [
      'OWASP Top 10',
      'Authentication and authorization',
      'IDOR / BOLA',
      'XSS',
      'SQL Injection',
      'SSRF',
      'Business logic vulnerabilities',
    ],
  },
  {
    id: 'api',
    title: 'API Security',
    summary: 'Validating object-level and function-level trust boundaries across modern REST and JSON APIs.',
    iconName: 'Code2',
    items: [
      'OWASP API Security Top 10',
      'JWT security',
      'Broken object-level authorization',
      'Broken function-level authorization',
      'Mass assignment',
      'API authentication testing',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud Security',
    summary: 'Reviewing cloud identity permissions, exposed services, and external cloud attack surfaces.',
    iconName: 'Cloud',
    items: [
      'AWS security fundamentals',
      'Azure security fundamentals',
      'IAM security',
      'Cloud misconfigurations',
      'Cloud attack surface assessment',
    ],
  },
  {
    id: 'vapt',
    title: 'Vulnerability Assessment and Penetration Testing',
    summary: 'End-to-end assessment lifecycle from reconnaissance to verified impact and clear remediation.',
    iconName: 'Radar',
    items: [
      'Reconnaissance',
      'Attack surface mapping',
      'Endpoint discovery',
      'Manual vulnerability validation',
      'Exploitation and impact assessment',
      'Professional reporting',
    ],
  },
];

export const toolsData: ToolItem[] = [
  {
    name: 'Burp Suite',
    category: 'Web & API Proxy',
    purpose: 'Request interception, manual parameter tampering, and authorization testing.',
    iconName: 'Bug',
  },
  {
    name: 'Kali Linux',
    category: 'Testing Platform',
    purpose: 'Primary offensive security environment and custom assessment workflows.',
    iconName: 'Terminal',
  },
  {
    name: 'Nmap',
    category: 'Network Discovery',
    purpose: 'Host discovery, port enumeration, and service fingerprinting.',
    iconName: 'Radar',
  },
  {
    name: 'FFUF',
    category: 'Web Fuzzer',
    purpose: 'High-speed directory, virtual host, and parameter discovery.',
    iconName: 'Zap',
  },
  {
    name: 'SQLmap',
    category: 'Database Testing',
    purpose: 'Automated verification of SQL injection vectors after manual triage.',
    iconName: 'Database',
  },
  {
    name: 'Metasploit',
    category: 'Exploitation Framework',
    purpose: 'Controlled validation of service exposures and post-exploitation paths.',
    iconName: 'Cpu',
  },
  {
    name: 'OWASP ZAP',
    category: 'DAST & Inspection',
    purpose: 'Supplementary web scanning, passive inspection, and baseline coverage.',
    iconName: 'Shield',
  },
];

export const experienceData: ExperienceItem[] = [
  {
    role: 'Cyber Security Analyst Intern',
    company: 'Rudra Tech Services',
    period: 'March 2026 – September 2026',
    location: 'Aurangabad, Maharashtra, India',
    recognition: 'Recognized as Intern of the Month in June 2026',
    responsibilities: [
      'Performed VAPT on web applications and APIs.',
      'Identified, validated and reported security vulnerabilities.',
      'Supported security assessments.',
      'Worked on security hardening and remediation verification.',
      'Recognized as Intern of the Month in June 2026.',
    ],
  },
];

export const certificationsData: CertificationItem[] = [
  {
    title: 'Certified Red Teaming Analyst (CRTA)',
    issuer: 'CyberWarFare Labs',
    badge: 'RED TEAM',
  },
  {
    title: 'Certified Multi-Cloud Red Team Analyst (MCRTA)',
    issuer: 'CyberWarFare Labs',
    badge: 'MULTI-CLOUD',
  },
  {
    title: 'Certified Cyber Security Analyst (C3SA)',
    issuer: 'CyberWarFare Labs',
    badge: 'SECURITY ANALYST',
  },
  {
    title: 'Cisco Ethical Hacker',
    issuer: 'Cisco Networking Academy',
    badge: 'ETHICAL HACKING',
  },
  {
    title: 'IBM Cybersecurity Fundamentals',
    issuer: 'IBM',
    badge: 'FUNDAMENTALS',
  },
];

export const educationData: EducationItem[] = [
  {
    degree: 'B.Sc. Computer Science',
    institution: 'Dr. Babasaheb Ambedkar Marathwada University',
    status: 'Completed',
    details: 'Undergraduate foundation in computer networks, operating systems, algorithms, and security principles.',
  },
  {
    degree: 'PG Diploma in Digital & Cyber Forensics',
    institution: 'Government Institute of Forensic Science, Aurangabad',
    status: 'In Progress',
    details: 'Specialized postgraduate training in digital forensics, incident investigation, and cyber law.',
  },
];

export const researchData: ResearchItem[] = [
  {
    id: 'zot-advisory',
    title: 'ZOT Security Advisory',
    affectedTechnology: 'zot OCI Container Registry',
    category: 'Responsible Disclosure • Credited Reporter',
    status: 'Patched in v2.1.22',
    technicalOverview:
      'Identified and responsibly disclosed a security issue affecting zot, an OCI-native container image registry. Coordinated privately with project maintainers through remediation verification.',
    impact:
      'Addressed upstream in the official v2.1.22 release to protect container registry deployments.',
    remediation:
      'Upgrade affected zot instances to version 2.1.22 or later as published in the official release advisory.',
  },
  {
    id: 'msrc-2026',
    title: 'Microsoft MSRC Special Mentions 2026',
    affectedTechnology: 'Microsoft Online Services',
    category: 'Coordinated Vulnerability Disclosure',
    status: 'Recognized 2026',
    technicalOverview:
      'Discovered, manually validated, and responsibly submitted security findings through the Microsoft Security Response Center (MSRC) coordinated disclosure process.',
    impact:
      'Enabled timely triage and defensive hardening across enterprise online services.',
    remediation:
      'Reported findings were remediated by the Microsoft engineering and MSRC response teams.',
  },
  {
    id: 'upcoming-writeups',
    title: 'Upcoming Security Write-Ups & Research Archive',
    affectedTechnology: 'Web, API & Cloud Targets',
    category: 'In Coordinated Disclosure',
    status: 'Archive Slot',
    technicalOverview:
      'Dedicated space for forthcoming technical write-ups covering authorization bypass patterns, API trust-boundary flaws, and cloud misconfiguration research following responsible disclosure timelines.',
    impact:
      'Technical details are published only after vendor coordination and patch availability.',
    remediation:
      'Follow GitHub for public tooling releases and upcoming disclosed research summaries.',
    referenceUrl: 'https://github.com/tejassroot',
    referenceLabel: 'Follow on GitHub',
    isPlaceholder: true,
  },
];
