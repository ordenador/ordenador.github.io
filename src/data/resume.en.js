export const kairosReport =
  'https://es.linkedin.com/posts/leodinucci_kairos-kairos-iaag%C3%A9ntica-activity-7517751417114091521-pasq';

export const resumeData = {
  personalInfo: {
    name: 'Mario Faúndez',
    title: 'AI Platform & Engineering Leader',
    contact: {
      phone: '+56 984-255-714',
      email: 'mariofaundezvidal@gmail.com',
      location: 'Santiago, Chile',
    },
  },
  profile: {
    text: `I took <strong>Kairos</strong> from an idea to Falabella Group’s AI platform. In October 2026, the group reported <a href="${kairosReport}">65 applications in production</a>. I have over 15 years in infrastructure, DevOps and AI. I’m looking to lead AI platforms or engineering teams.`,
  },
  highlights: [
    {
      title: 'Building Kairos from scratch',
      story: { href: 'https://mfaundez.com/en/#kairos', label: 'Read story' },
      detail:
        'I created Kairos at Falabella Financiero so each team didn’t have to sort out model access, permissions and costs on its own.',
    },
    {
      title: 'Cross-functional leadership and influence',
      detail:
        'There were doubts at first. I showed the working platform to Architecture, Data, DataOps and Security, teams that didn’t report to me. I addressed their objections and we refined the proposal together.',
    },
  ],

  socialLinks: [
    {
      platform: 'linkedin',
      url: 'https://www.linkedin.com/in/mariofaundez',
      display: 'linkedin.com/in/mariofaundez',
    },
    {
      platform: 'github',
      url: 'https://github.com/ordenador',
      display: 'github.com/ordenador',
    },
  ],
  education: [
    {
      degree: "Master's Degree in Artificial Intelligence",
      institution: 'Pontificia Universidad Católica de Chile',
      period: '2021 - 2022',
      location: 'Santiago, Chile',
    },
    {
      degree: 'Diploma in IT Project Management and Evaluation',
      institution: 'Universidad de Chile',
      period: 'Jun 2013 - Dec 2013',
      location: 'Santiago, Chile',
    },
    {
      degree: 'Civil Computer Engineering',
      institution: 'Universidad Tecnológica Metropolitana',
      period: '2005 - 2010',
      location: 'Santiago, Chile',
      details: ['Graduated with distinction'],
    },
  ],
  experience: [
    {
      title: 'AI Platform Lead (GenOps Lead)',
      company: 'Falabella Group',
      period: 'Mar 2026 - Nov 2026',
      duration: '9 mos',
      location: 'Santiago, Chile',
      workType: 'Hybrid',
      responsibilities: [
        'Led the Kairos platform, which gave banking and retail developers self-service access to AI models for their applications and agents.',
        'Worked with platform, architecture and security teams, as well as external partners, to grow Kairos across the group.',
        'Worked with AI architects to build permissions, usage tracking and cost controls into the platform.',
        'Promoted the Model Context Protocol (MCP) as a common way for agents to connect to tools across teams.',
        'Promoted InnerSource so other teams across the group could contribute to Kairos.',
      ],
    },
    {
      title: 'AI Platform Lead (GenOps Lead)',
      company: 'Falabella Financiero',
      period: 'May 2024 - Feb 2026',
      duration: '1 yr 10 mos',
      location: 'Santiago, Chile',
      workType: 'Hybrid',
      responsibilities: [
        'Led GenOps and designed the initial architecture for Kairos so teams could use multiple AI models with consistent security, privacy and cost controls.',
        'Banco Falabella used Kairos to answer customer questions on WhatsApp with conversational AI.',
        'Presented Kairos at Google Cloud Summit Chile 2025, as part of Banco Falabella’s case study.',
      ],
    },
    {
      title: 'DevOps Lead - R&D, Developer Experience Team',
      company: 'Falabella Financiero',
      period: 'Nov 2023 - Apr 2024',
      duration: '6 mos',
      location: 'Santiago, Chile',
      responsibilities: [
        'Led Developer Experience and defined architecture standards for internal platforms.',
        'Automated manual deployment steps and managed the budget for internal developer tools.',
        'Built a generative AI tool that extracted solutions from past incidents to expand the support knowledge base.',
      ],
    },
    {
      title: 'DevOps Lead - R&D Team in Architecture',
      company: 'Falabella Financiero',
      period: 'Nov 2020 - Oct 2023',
      duration: '3 yrs',
      location: 'Santiago, Chile',
      responsibilities: [
        'Led the team driving DevOps adoption. We worked with 5 platform teams to standardize processes and reduce duplicate work.',
        'Implemented Backstage as an internal developer portal so engineers could find information and access services independently.',
        'Defined Kubernetes standards for Falabella Financiero with technology vendors.',
      ],
    },
    {
      title: 'DevOps Lead - New Technologies Team',
      company: 'Falabella Financiero',
      period: 'Jul 2019 - Oct 2020',
      duration: '1 yr 4 mos',
      location: 'Santiago, Chile',
      responsibilities: [
        'Led the team evaluating new technologies for the Digital Factory.',
        'Implemented monitoring and alerts with Prometheus and promoted Kubernetes adoption.',
      ],
    },
    {
      title: 'DevOps Engineer',
      company: 'Falabella Financiero',
      period: 'Oct 2017 - Jun 2019',
      duration: '1 yr 9 mos',
      location: 'Santiago, Chile',
      responsibilities: [
        'Introduced a pipeline with reusable Terraform templates for Docker clusters. We replaced manual setup with a set of variables for each environment.',
        'Automated secrets management with Vault in continuous integration pipelines.',
      ],
    },
    {
      title: 'DevOps Consultant',
      company: 'Finalis',
      period: 'Jun 2020 - Jul 2022',
      duration: '2 yrs 2 mos',
      location: 'Santiago, Chile',
      responsibilities: [
        'As an independent consultant, advised the DevOps team on continuous integration, infrastructure as code and team workflows.',
      ],
    },
    {
      title: 'System Administration Specialist',
      company: 'LATAM Airlines Group',
      period: 'Jan 2016 - Oct 2017',
      duration: '1 yr 10 mos',
      location: 'Santiago, Chile',
      responsibilities: [
        'Managed infrastructure, development environments and CI/CD tools for software teams.',
        'Automated database and CMS maintenance and administered highly available MySQL databases.',
      ],
    },
    {
      title: 'System Administration Specialist',
      company: 'Adessa Falabella',
      period: 'Jul 2012 - Dec 2015',
      duration: '3 yrs 6 mos',
      location: 'Santiago, Chile',
      responsibilities: [
        'Administered Linux and AIX servers, storage and IBM Virtual I/O Server.',
        'Automated tasks with Bash and Python and supported Nagios monitoring.',
      ],
    },
    {
      title: 'Support Engineer',
      company: 'ARS Servicios Profesionales',
      period: 'Jun 2011 - Jun 2012',
      duration: '1 yr 1 mo',
      location: 'Santiago, Chile',
      responsibilities: [
        'Supported mission-critical Unix, OpenVMS and Windows systems for enterprise clients.',
        'Virtualized HP AlphaServer systems on x86 and administered VMware ESXi.',
      ],
    },
  ],
  skills: {
    'Change Maker': [
      'AI Strategy',
      'Data & AI Governance',
      'Process Automation',
      'Operational Excellence',
      'Vendor Management',
      'Team Leadership',
      'InnerSource',
      'Agile / DevOps',
    ],
    IT: [
      'Generative AI',
      'LLMs · RAG',
      'AI Agents · MCP',
      'Data & AI Platforms',
      'CI/CD',
      'Infrastructure as Code',
      'Kubernetes',
      'GCP · AWS · Azure',
      'Python',
      'Terraform',
      'FinOps',
    ],
  },
  languages: [
    { name: 'English', level: 'Advanced' },
    { name: 'Spanish', level: 'Native' },
  ],
  certifications: {
    Coursera: [
      {
        name: 'Elastic Cloud Infrastructure: Scaling and Automation',
        url: 'https://www.coursera.org/learn/gcp-infrastructure-scaling-automation',
      },
      {
        name: 'App Deployment, Debugging, and Performance',
        url: 'https://www.coursera.org/learn/app-deployment-debugging-performance',
      },
      {
        name: 'Architecting with Google Kubernetes Engine',
        url: 'https://www.coursera.org/learn/architecting-with-google-kubernetes-engine',
      },
      {
        name: 'Essential Cloud Infrastructure: Core Services',
        url: 'https://www.coursera.org/learn/gcp-infrastructure-core-services',
      },
      {
        name: 'Getting Started with Google Kubernetes Engine',
        url: 'https://www.coursera.org/learn/google-kubernetes-engine',
      },
      {
        name: 'Google Cloud Platform Fundamentals: Core Infrastructure',
        url: 'https://www.coursera.org/learn/gcp-fundamentals',
      },
    ],
    Qwiklabs: [
      {
        name: 'Kubernetes Solutions',
        url: 'https://www.cloudskillsboost.google/quests/29',
      },
      {
        name: 'Managing Cloud Infrastructure with Terraform',
        url: 'https://www.cloudskillsboost.google/quests/44',
      },
      {
        name: 'Networking in the Google Cloud',
        url: 'https://www.cloudskillsboost.google/quests/31',
      },
      {
        name: 'BigQuery for Machine Learning',
        url: 'https://www.cloudskillsboost.google/quests/55',
      },
      {
        name: 'Data Engineering',
        url: 'https://www.cloudskillsboost.google/quests/25',
      },
    ],
  },
  interests: ['Learning', 'Technology', 'Music - Bass guitar', 'Games', 'Artificial Intelligence'],
};
