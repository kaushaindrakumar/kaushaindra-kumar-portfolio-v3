export const profile = {
  name: 'Kaushaindra Kumar',
  title: 'Software Engineer',
  description: 'I’m a Java full stack developer with nearly three years of professional experience building Spring Boot REST APIs, React applications and Python-based AI workflows. I built and released NexusQueue, an open-source distributed task platform with fault recovery, automated tests and documented benchmarks.',
  email: 'kaushindarchaudhary1234@gmail.com',
  github: 'https://github.com/kaushaindrakumar',
  linkedin: 'https://www.linkedin.com/in/kaushaindra-k-839601236',
  whatsapp: 'https://wa.me/918630690579',
  education: 'Bachelor of Technology (B.Tech)',
  specialization: 'Computer Science and Engineering',
  university: 'Dr. A.P.J. Abdul Kalam Technical University',
  years: '2019–2023',
  graduateEducation: {
    confirmed: true,
    degree: 'Master of Technology (M.Tech)',
    institution: 'Dr. A.P.J. Abdul Kalam Technical University',
    years: '2025–2027 (Pursuing)',
    specialization: 'Artificial Intelligence and Machine Learning',
  },
  additionalExperience: [] as { confirmed: boolean; title: string; company: string; date: string; detail: string }[],
};

const graduate = profile.graduateEducation;
export const education = [
  ...(graduate.confirmed && graduate.specialization.trim() ? [graduate] : []),
  { degree: profile.education, specialization: profile.specialization, institution: profile.university, years: profile.years },
];

export const currentEmployment = {
  title: 'Full Stack AI Engineer',
  company: 'TechnoGlobe (SRCs Infotech)',
  date: 'April 2026 – Present',
  detail: 'Built Spring Boot and Python APIs for interviews and assessments, implemented performance reporting, and integrated OpenAI and Gemini into conversational assessments. Contributed to AI proctoring and model evaluation for human review.',
};

export const experience = [
  currentEmployment,
  { title: 'Full Stack Java Developer', company: 'GrapesCab Pvt. Ltd.', date: 'October 2025–March 2026', detail: 'Built Spring Boot APIs for driver onboarding, ride booking and trip management. Integrated booking and route optimization into React dashboards and contributed to payment processing and transaction logging.' },
  { title: 'Java Backend Developer', company: 'Divus E-Commerce Pvt. Ltd.', date: 'April 2024–September 2025', detail: 'Built Spring Boot services for authentication, catalogs, inventory and orders on PujaShoppe. Secured customer and admin endpoints, optimized JPA/Hibernate queries and tested business logic with JUnit.' },
  ...profile.additionalExperience.filter(entry => entry.confirmed),
];

export const filters = ['All Projects', 'Backend', 'Full Stack', 'Distributed Systems', 'Applied AI'] as const;
export const roles = ['Backend', 'Full Stack', 'Frontend', 'Applied AI'] as const;
export const chapterNames = ['Overview', 'Problem', 'Requirements', 'Architecture', 'Technology selection', 'Implementation', 'Engineering challenges', 'Trade-offs', 'Testing', 'Security', 'Performance', 'Limitations', 'Verification'] as const;
type Chapter = typeof chapterNames[number];
export type ExternalLink = { label: string; href: string };
export type Project = {
  slug: string;
  name: string;
  description: string;
  tags: (typeof filters)[number][];
  roles: (typeof roles)[number][];
  stack: string[];
  status: string;
  evidence: string[];
  links: ExternalLink[];
  chapters: Partial<Record<Chapter, string>>;
};
const repo = profile.github + '/nexusqueue';
const docs = repo + '/blob/main/docs/';
export const metrics = [
  ['100/100', 'Checksum tasks completed'],
  ['36.46 ms', 'p95 submission latency'],
  ['≈2.46 s', 'p95 observed completion'],
  ['19', 'Recorded automated tests'],
];

export const projects: Project[] = [
  {
    slug: 'nexusqueue', name: 'NexusQueue', description: 'A distributed platform for scheduling, executing and observing background jobs.',
    tags: ['Backend', 'Full Stack', 'Distributed Systems'], roles: ['Backend', 'Full Stack', 'Frontend'],
    stack: ['Java 21', 'Spring Boot', 'React', 'TypeScript', 'Apache Kafka', 'PostgreSQL', 'Redis', 'Docker Compose', 'Prometheus', 'GitHub Actions'],
    status: 'Published release · v1.0.0', evidence: ['Public source', 'Published release', 'Successful public CI run', 'Controlled local benchmark'],
    links: [
      { label: 'View Source Code', href: repo },
      { label: 'View Release', href: repo + '/releases/tag/v1.0.0' },
      { label: 'View CI Evidence', href: repo + '/actions/runs/48695721218' },
      { label: 'Read Architecture', href: docs + 'architecture.md' },
      { label: 'Engineering Report', href: docs + 'engineering-report.md' },
      { label: 'Runtime Image Remediation', href: docs + 'runtime-image-remediation.md' },
    ],
    chapters: {
      Overview: 'Distributed Task Scheduling and Execution Platform. A Spring Boot control plane, Kafka delivery and Java workers handle scheduled jobs while the React interface displays their execution history.',
      Problem: 'Long-running work needs to survive process and broker interruptions. Clients also need a durable record of attempts, failures and completion.',
      Requirements: 'Accept immediate and scheduled jobs, persist task state, recover abandoned work, bound retries and expose failures and metrics.',
      Architecture: 'PostgreSQL stores the authoritative task state. A transactional outbox bridges committed scheduling decisions and Kafka. Workers claim execution attempts using leases and report results against the current attempt.',
      'Technology selection': 'Java 21 and Spring Boot support the API and worker. Kafka carries dispatch events, PostgreSQL persists state, and Prometheus exposes runtime metrics. Docker Compose runs the local environment.',
      Implementation: 'The scheduler dispatches eligible jobs, and the outbox relay publishes events to Kafka. Failed attempts become eligible for retry. Exhausted tasks enter dead-letter handling for inspection.',
      'Engineering challenges': 'At-least-once delivery allows duplicate events. Expected-attempt checks and leases prevent stale results from overwriting newer attempts. External side effects still require handler-level idempotency.',
      'Trade-offs': 'The outbox adds a relay and database writes in exchange for recovering dispatch after a crash. Leases add a recovery delay when a worker disappears.',
      Testing: 'The engineering report records 9 backend tests, 1 Docker-backed integration scenario, 5 Vitest tests and 4 Playwright scenarios. The linked GitHub Actions run concluded successfully.',
      Security: 'The published runtime-image remediation records zero high or critical findings in the rescanned default runtime images. The optional Grafana image had three high findings.',
      Performance: 'In a controlled local Docker benchmark, four submitting clients and one worker completed 100 of 100 checksum tasks. The recorded p95 submission latency was 36.46 ms and p95 observed completion was approximately 2.46 seconds.',
      Limitations: 'The benchmark covers a local checksum workload. Public deployment and production traffic measurements are unavailable.',
    },
  },
  {
    slug: 'fintech-gateway', name: 'FinTech Payment & Fraud Detection Gateway', description: 'Payment APIs and asynchronous screening workflows for fraud detection.',
    tags: ['Backend'], roles: ['Backend'], stack: ['Java', 'Spring Boot', 'Kafka', 'OAuth2', 'JWT', 'Redis'],
    status: 'Public evidence unavailable', evidence: ['Owner-described implementation'],
    links: [],
    chapters: {
      Problem: 'Accept payment requests while supporting fraud screening workflows.',
      Requirements: 'Authenticated payment APIs, asynchronous screening and cached merchant verification.',
      Architecture: 'Spring Boot handles payment ingestion. Kafka decouples ingestion from the screening workflow. Redis caches merchant verification data.',
      Implementation: 'The supplied project description identifies Java and Spring Boot for the payment API and Kafka for asynchronous screening.',
      'Engineering challenges': 'The separation introduces a period in which a request has been accepted and screening is still pending.',
      'Trade-offs': 'Asynchronous screening reduces coupling between API and screening work. Callers need a way to interpret a pending screening outcome.',
      Security: 'OAuth2 and JWT are part of the described API design. Public security testing evidence is unavailable.',
    },
  },
  {
    slug: 'ecommerce-platform', name: 'E-Commerce Microservices Platform', description: 'Service discovery, gateway routing and asynchronous checkout for commerce workflows.',
    tags: ['Backend', 'Distributed Systems'], roles: ['Backend', 'Full Stack'], stack: ['Spring Cloud', 'Eureka', 'API Gateway', 'RabbitMQ', 'JPA', 'Hibernate'],
    status: 'Public evidence unavailable', evidence: ['Owner-described implementation'],
    links: [],
    chapters: {
      Problem: 'Route commerce requests and let checkout work continue asynchronously across service boundaries.',
      Requirements: 'Service discovery, request routing, asynchronous checkout, and efficient persistence.',
      Architecture: 'Eureka supports service discovery, the API Gateway routes client requests and RabbitMQ carries asynchronous checkout events. Services use JPA and Hibernate for persistence.',
      Implementation: 'The supplied implementation summary describes indexing and lazy loading for database access.',
      'Engineering challenges': 'Checkout can span multiple service responsibilities, so intermediate results and failures need to be represented across boundaries.',
      'Trade-offs': 'Queue-based checkout reduces synchronous coupling while introducing eventual completion and additional operational state.',
    },
  },
  {
    slug: 'datascout-ai', name: 'DataScout.AI', description: 'A learning and assessment platform with structured modules and LLM integration.',
    tags: ['Full Stack', 'Applied AI'], roles: ['Full Stack', 'Frontend', 'Applied AI'], stack: ['Next.js', 'Spring Boot', 'PostgreSQL', 'LLM integration'],
    status: 'Private source · Development stage', evidence: ['Owner-described implementation'],
    links: [],
    chapters: {
      Problem: 'Organize learning materials and assessments in one application.',
      Requirements: 'Structured learning modules, assessment workflows, persistent data and LLM integration.',
      Architecture: 'The Next.js frontend presents learning modules and assessments. A Spring Boot backend supports content and assessment workflows with PostgreSQL persistence.',
      Implementation: 'The project covers learning management, assessment workflows and integration with a language model.',
      'Engineering challenges': 'Learning and assessment records need consistent persistence across application workflows.',
      'Trade-offs': 'Separating the interface and service allows each to evolve independently and adds an API contract to maintain.',
      Security: 'The public case study is limited to a high-level system description. Source code and learner records remain private.',
      Limitations: 'Development-stage project. Public release, deployment and performance evidence are unavailable.',
    },
  },
];

export const skills = [
  ['Languages', 'Java, TypeScript, JavaScript, Python, SQL', 'nexusqueue'],
  ['Backend', 'Spring Boot, Spring Cloud, REST, JPA, Hibernate', 'ecommerce-platform'],
  ['Frontend', 'React, Next.js, HTML, CSS', 'datascout-ai'],
  ['Distributed systems', 'Kafka, RabbitMQ, outbox, worker leases', 'nexusqueue'],
  ['Databases', 'PostgreSQL, Redis', 'nexusqueue'],
  ['AI & data', 'LLM integration, learning and assessment workflows', 'datascout-ai'],
  ['Security', 'OAuth2, JWT, runtime image scanning', 'fintech-gateway'],
  ['Testing', 'Backend automation, browser smoke tests', 'nexusqueue'],
  ['DevOps', 'Git, GitHub Actions, Docker Compose, Prometheus', 'nexusqueue'],
];

type Credential = { title: string; issuer: string; href: string; date: string; type: string };

const dataScienceCredential: Credential & { verified: boolean } = {
  title: 'Data Science and Machine Learning Certification',
  issuer: '',
  href: '',
  date: '',
  type: '',
  verified: false,
};

export const credentials: Credential[] = [
  {
    title: 'Programming Foundations with JavaScript, HTML and CSS',
    issuer: 'Duke University · Coursera',
    date: 'November 2024',
    type: 'Non-credit course certificate',
    href: 'https://www.coursera.org/account/accomplishments/verify/E42Q1TX43S1J',
  },
  {
    title: 'Project Management Essentials',
    issuer: 'Howard University · Coursera',
    date: 'October 2024',
    type: 'Non-credit course certificate',
    href: 'https://www.coursera.org/account/accomplishments/verify/RW3Y58YE8776',
  },
  ...(dataScienceCredential.verified && dataScienceCredential.href.startsWith('https://') && dataScienceCredential.issuer
    ? [dataScienceCredential] : []),
];

export const nav = [
  ['Home', '/#home'], ['About', '/#about'], ['Projects', '/#projects'],
  ['Experience', '/#experience'], ['Skills', '/#skills'], ['Education', '/#education'],
  ['Certifications', '/#certifications'], ['Contact', '/contact/'],
];
export const resume: string = '/resume/Kaushaindra_Kumar_Software_Engineer_Resume.pdf';
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '');
