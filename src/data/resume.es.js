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
      'Lideré la plataforma Kairos. Con ella, los equipos de banca y retail crearon aplicaciones y agentes de IA sin gestionar el acceso a cada modelo.',
      'Trabajé con plataforma, arquitectura, seguridad y proveedores externos para llevar Kairos a más equipos del grupo.',
      'Definí con los arquitectos de IA cómo manejar los permisos, la trazabilidad y los costos en la plataforma.',
      'Promoví InnerSource para que otros equipos pudieran contribuir a Kairos.',
    ],
  },
  {
    duration: '1 año 10 meses',
    workType: 'Híbrido',
    responsibilities: [
      'Lideré la iniciativa GenOps y diseñé la arquitectura inicial de Kairos. El objetivo era usar distintos modelos de IA con los mismos controles de seguridad, privacidad y costos.',
      'Banco Falabella usó Kairos para atender consultas de clientes por WhatsApp con IA conversacional.',
      'Presenté Kairos en Google Cloud Summit Chile 2025, como parte del caso de Banco Falabella.',
    ],
  },
  {
    period: 'Nov 2023 - Abr 2024',
    duration: '6 meses',
    responsibilities: [
      'Lideré el equipo de Developer Experience y definí estándares de arquitectura para las plataformas internas.',
      'Automaticé pasos manuales del despliegue y administré el presupuesto de herramientas internas.',
      'Desarrollé una herramienta de IA generativa que extraía soluciones de incidentes anteriores y las agregaba a la base de conocimiento.',
    ],
  },
  {
    duration: '3 años',
    responsibilities: [
      'Lideré el equipo que impulsaba la adopción de DevOps. Trabajamos con 5 equipos de plataforma para estandarizar procesos y reducir el trabajo duplicado.',
      'Implementé Backstage como portal interno para que los desarrolladores encontraran información y servicios por su cuenta.',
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
    text: `Llevé <strong>Kairos</strong> de una idea a la plataforma de IA del Grupo Falabella. En octubre de 2026, el grupo reportó <a href="${kairosReport}">65 aplicaciones en producción</a>. Tengo más de 15 años en infraestructura, DevOps e IA. Busco liderar plataformas de IA o equipos de ingeniería.`,
  },
  highlights: [
    {
      title: 'Creación de Kairos',
      story: { href: 'https://mfaundez.com/#kairos', label: 'Ver historia' },
      detail:
        'Cada equipo tenía que ver por su cuenta el acceso a los modelos, los permisos y los costos. Creé Kairos como un autoservicio, para que pudieran avanzar sin depender de tickets.',
    },
    {
      title: 'Trabajo con otras áreas',
      detail:
        'Al principio había dudas. Arquitectura, Datos, DataOps y Seguridad no dependían de mí. Les mostré Kairos funcionando, escuché sus objeciones y lo fuimos ajustando juntos.',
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
      'Agentes IA',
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
