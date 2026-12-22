export const archiveObjects = {
  journal: {
    eyebrow: 'Personal file',
    title: 'The Investigator',
    text: 'A quiet observer with a taste for difficult truths. This archive introduces my work in Trust & Safety, investigation and thoughtful digital experiences.',
  },
  magnifier: {
    eyebrow: 'Method',
    title: 'The armillary sphere',
    text: 'Look closer. My practice combines careful evidence, human judgement and systems thinking. Every clue is considered; every conclusion earns its place.',
  },
  letter: {
    eyebrow: 'Correspondence',
    title: 'A letter by owl',
    text: 'Welcome, reader. The owl has carried this letter a long way. Five chambers lie open to you beyond the wardrobe. Begin here, then follow the Archive rooms menu to the Frozen Library, the Lantern Road, the Rune Ruins and the Ice Palace.',
  },
  clock: {
    eyebrow: 'Curiosity',
    title: 'The hourglass',
    text: 'Its sand keeps no ordinary hour. Fourteen years have run through it, from the first mapping queue to the newest AI-governance file. Walk the Lantern Road to travel them in order.',
  },
}

export const environments = [
  { name: 'The Wardrobe Room', status: 'open' },
  { name: 'The Frozen Library', status: 'open' },
  { name: 'The Lantern Road', status: 'open' },
  { name: 'The Rune Ruins', status: 'open' },
  { name: 'The Ice Palace', status: 'open' },
]

export const investigationObjects = {
  'case-wall': {
    eyebrow: 'GitHub / Microsoft · April 2021 – January 2026',
    title: 'The Case Wall',
    intro: 'Major investigations and complex abuse patterns.',
    sections: [
      {
        heading: 'Trust & Safety Specialist II',
        text: 'Developed and operationalised policies and enforcement playbooks. Investigated impersonation, account takeover, phishing, malware and coordinated abuse.',
      },
      {
        heading: 'Casework',
        text: 'Worked on the Sulli Deals and Bulli Bai targeted-harassment cases and led the incident response to the tj-actions supply-chain attack affecting approximately 23,000 repositories.',
      },
      {
        heading: 'Coordination',
        text: 'Collaborated with Engineering, Product, Policy, Legal and Support.',
      },
    ],
  },
  'policy-ledger': {
    eyebrow: 'GitHub / Microsoft · April 2021 – January 2026',
    title: 'The Policy Ledger',
    intro: 'Policies, SOPs and playbooks written for live enforcement.',
    sections: [
      {
        heading: 'Account takeover',
        text: 'Wrote an SOP on the tell-tale signs of account takeover, paired with a remediation playbook for restoring compromised accounts.',
      },
      {
        heading: 'Synthetic media',
        text: 'Authored a synthetic media policy setting out how manipulated and AI-generated content is assessed and enforced.',
      },
      {
        heading: 'Email spoofing',
        text: 'Wrote a policy and playbook for identifying spoofed email used to impersonate others and to file abusive copyright claims.',
      },
      {
        heading: 'Incident playbooks',
        text: 'Wrote playbooks for individual security incidents so each response could be repeated consistently.',
      },
    ],
  },
  'quality-dossier': {
    eyebrow: 'Meta · May 2015 – April 2021',
    title: 'The Quality Dossier',
    intro: 'Quality leadership, calibration, coaching and performance improvements.',
    sections: [
      {
        heading: 'Trust & Safety Quality Analyst',
        text: 'Supported quality and consistency across a 108-member multilingual team.',
      },
      {
        heading: 'Quality and operations',
        text: 'Improved review accuracy by 25% and reduced high-risk case turnaround by 20%.',
      },
      {
        heading: 'Reporting and coaching',
        text: 'Built Tableau dashboards and leadership reporting; supported reviewer coaching and performance improvement.',
      },
    ],
  },
  'intelligence-desk': {
    eyebrow: 'ALICE · March 2026 – April 2026',
    title: 'The Intelligence Desk',
    intro: 'OSINT, threat hunting and intelligence work.',
    sections: [
      {
        heading: 'Senior Intelligence Consultant (Freelance)',
        text: 'Performed OSINT and threat hunting, and supported the Rapid Alert Team.',
      },
      {
        heading: 'Monitoring and reporting',
        text: 'Monitored misinformation and produced actionable intelligence reporting.',
      },
    ],
  },
  'ai-governance': {
    eyebrow: 'CrowdStrike · June 2026 – October 2026',
    title: 'The AI Governance File',
    intro: 'AI-agent evaluation, compliance and legal operations.',
    sections: [
      {
        heading: 'Legal Shared Services Analyst — AI Governance & Legal Operations',
        text: 'Evaluated AI-agent outputs for accuracy and compliance. Worked with Salesforce workflows and audit-ready documentation. Built an AI-assisted policy tool.',
      },
    ],
  },
  'sulli-bulli': {
    eyebrow: 'Professional case study',
    title: 'Sulli Deals / Bulli Bai',
    intro: 'Targeted harassment investigations.',
    sections: [
      {
        heading: 'Context and risk',
        text: 'The case studies concerned targeted harassment and the heightened risk posed to named individuals by coordinated abuse.',
      },
      {
        heading: 'Nature of the work',
        text: 'Presented only at a portfolio-summary level; sensitive investigative details, evidence and internal processes are omitted.',
      },
      {
        heading: 'Role and contribution',
        text: 'Supported relevant Trust & Safety work in the GitHub / Microsoft Trust & Safety Specialist II role.',
      },
      {
        heading: 'Coordination and significance',
        text: 'The work required policy and cross-functional coordination and is significant as an example of targeted-harassment response.',
      },
    ],
  },
  'tj-actions': {
    eyebrow: 'Professional case study',
    title: 'tj-actions supply-chain attack',
    intro: 'Supply-chain attack incident response.',
    sections: [
      {
        heading: 'Context and risk',
        text: 'A widely used GitHub Action was compromised, putting the approximately 23,000 repositories that depended on it at risk.',
      },
      {
        heading: 'Nature of the investigation',
        text: 'The work concerned supply-chain abuse within the GitHub / Microsoft Trust & Safety context. Confidential evidence and investigative details are omitted.',
      },
      {
        heading: 'Role and contribution',
        text: 'Led the investigation end to end as Trust & Safety Specialist II: flagged and suspended the source, removed the vulnerable Gist and contributed to the CVE disclosure.',
      },
      {
        heading: 'Coordination and significance',
        text: 'The work involved cross-functional coordination. The incident is significant for its reported scale of approximately 23,000 repositories and supply-chain risk.',
      },
    ],
  },
}
