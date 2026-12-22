// Spanish (es-CL) locale. Shares non-translatable data (contact, skills,
// certifications, social links) with resume.en.js via spread; the experience
// overrides are index-coupled to the EN array order.
import { resumeData as en, kairosReport } from './resume.en.js';

const experienceEs = [
  {
    company: 'Grupo Falabella',
    duration: '9 meses',
    workType: 'Híbrido',
    responsibilities: [
      'Lideré el equipo de Kairos. Con la plataforma, los equipos de banca y retail pudieron crear aplicaciones y agentes de IA sin gestionar por separado el acceso a cada modelo.',
      'Coordiné el trabajo de ingenieros de plataformas de IA, arquitectos de agentes, especialistas en DevSecOps y proveedores externos.',
      'Definí con los arquitectos de IA cómo integrar en la plataforma los permisos, la trazabilidad de uso y el control de costos.',
      'Impulsé el uso de MCP para que los equipos pudieran reutilizar las conexiones entre agentes y herramientas.',
      'Promoví InnerSource para que otros equipos del grupo pudieran contribuir al desarrollo de Kairos.',
    ],
  },
  {
    duration: '1 año 10 meses',
    workType: 'Híbrido',
    responsibilities: [
      'Lideré la iniciativa GenOps y diseñé la arquitectura inicial de Kairos para que los equipos pudieran acceder a distintos modelos de IA con los mismos controles de seguridad, privacidad y costos.',
      'Banco Falabella usó Kairos para atender consultas de clientes por WhatsApp con IA conversacional.',
      'Presenté el caso del banco en Google Cloud Summit Chile 2025.',
    ],
  },
  {
    period: 'Nov 2023 - Abr 2024',
    duration: '6 meses',
    responsibilities: [
      'Lideré el equipo de Developer Experience y definí estándares de arquitectura para las plataformas internas.',
      'Automaticé pasos manuales del proceso de despliegue y administré el presupuesto de herramientas internas.',
      'Desarrollé una herramienta de IA generativa que extraía soluciones de incidentes anteriores para enriquecer la base de conocimiento.',
    ],
  },
  {
    duration: '3 años',
    responsibilities: [
      'Lideré el equipo que impulsaba la adopción de DevOps. Trabajamos con 5 equipos de plataforma para estandarizar procesos y reducir el trabajo duplicado.',
      'Implementé Backstage como portal interno para que los desarrolladores pudieran consultar información y acceder a servicios por su cuenta.',
      'Definí con proveedores tecnológicos los criterios de uso de Kubernetes en Falabella Financiero.',
    ],
  },
  {
    duration: '1 año 4 meses',
    responsibilities: [
      'Dirigí el equipo que evaluaba nuevas tecnologías para la fábrica digital.',
      'Implementé monitoreo y alertas con Prometheus e impulsé la adopción de Kubernetes.',
    ],
  },
  {
    duration: '1 año 9 meses',
    responsibilities: [
      'Introduje un pipeline con plantillas de Terraform para crear clústeres Docker. Pasamos de configurarlos a mano a definir solo las variables de cada entorno.',
      'Automaticé la gestión de secretos con Vault en los flujos de integración continua.',
    ],
  },
  {
    duration: '2 años 2 meses',
    responsibilities: [
      'Como consultor independiente, asesoré al equipo de DevOps en integración continua, infraestructura como código y organización del trabajo.',
    ],
  },
  {
    period: 'Ene 2016 - Oct 2017',
    duration: '1 año 10 meses',
    responsibilities: [
      'Administré infraestructura, entornos de desarrollo y herramientas de integración y despliegue continuo.',
      'Automaticé el mantenimiento de bases de datos y gestores de contenido. Administré MySQL en alta disponibilidad.',
    ],
  },
  {
    period: 'Jul 2012 - Dic 2015',
    duration: '3 años 6 meses',
    responsibilities: [
      'Administré servidores Linux y AIX, sistemas de almacenamiento e IBM Virtual I/O Server.',
      'Automaticé tareas con Bash y Python y di soporte al monitoreo con Nagios.',
    ],
  },
  {
    duration: '1 año 1 mes',
    responsibilities: [
      'Di soporte a sistemas críticos Unix, OpenVMS y Windows de grandes empresas.',
      'Virtualicé servidores HP AlphaServer sobre x86 y administré VMware ESXi.',
    ],
  },
];

export const resumeData = {
  ...en,
  profile: {
    text: `Creé <strong>Kairos</strong>, la plataforma de IA del Grupo Falabella, y lideré al equipo que la hizo crecer. En octubre de 2026, el grupo reportó <a href="${kairosReport}">65 aplicaciones en producción</a>. Tengo más de 15 años en infraestructura, DevOps e IA. Busco liderar plataformas de IA o equipos de ingeniería.`,
  },
  highlights: [
    {
      title: 'Creación de Kairos',
      story: { href: 'https://mfaundez.com/#kairos', label: 'Ver historia' },
      detail:
        'Ideé Kairos y construí la primera versión desde cero en Falabella Financiero. Con el equipo la convertimos en la plataforma de IA del Grupo Falabella.',
    },
    {
      title: 'Liderazgo e influencia transversal',
      detail:
        'Al principio había dudas sobre Kairos. Les mostré una versión funcionando a Arquitectura, Datos, DataOps y Seguridad, respondí sus objeciones y ajustamos juntos la propuesta hasta sacarla adelante.',
    },
  ],
  education: [
    {
      degree: 'Magíster en Inteligencia Artificial',
      institution: 'Pontificia Universidad Católica de Chile',
      period: '2021 - 2022',
      location: 'Santiago, Chile',
    },
    {
      degree: 'Diplomado en Gestión y Evaluación de Proyectos Informáticos',
      institution: 'Universidad de Chile',
      period: 'Jun 2013 - Dic 2013',
      location: 'Santiago, Chile',
    },
    {
      degree: 'Ingeniería Civil en Computación mención Informática',
      institution: 'Universidad Tecnológica Metropolitana',
      period: '2005 - 2010',
      location: 'Santiago, Chile',
      details: ['Titulado con distinción'],
    },
  ],
  experience: en.experience.map((exp, i) => ({ ...exp, ...experienceEs[i] })),
  skills: {
    'Change Maker': [
      'Estrategia de IA',
      'Gobierno de datos e IA',
      'Automatización de procesos',
      'Excelencia operacional',
      'Gestión de proveedores',
      'Liderazgo de equipos',
      'InnerSource',
      'Agile / DevOps',
    ],
    IT: [
      'IA Generativa',
      'LLMs · RAG',
      'Agentes IA · MCP',
      'Plataformas de datos e IA',
      'CI/CD',
      'Infraestructura como código',
      'Kubernetes',
      'GCP · AWS · Azure',
      'Python',
      'Terraform',
      'FinOps',
    ],
  },
  languages: [
    { name: 'Inglés', level: 'Avanzado' },
    { name: 'Español', level: 'Nativo' },
  ],
  interests: [
    'Aprendizaje',
    'Tecnología',
    'Música - Bajo',
    'Videojuegos',
    'Inteligencia Artificial',
  ],
};
