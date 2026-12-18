export const profile = {
  name: 'Gabriel Matias',
  github: 'https://github.com/GabriellMatias',
  linkedin: 'https://www.linkedin.com/in/gabriell-matias-03b98421a/',
  email: 'gabriel.goiasat@gmail.com',
}

export const experience = [
  { role: 'Java Tech Lead', company: 'Foursys', time: '2026 – present', description: 'Lead technical delivery for financial services, with a focus on Java microservices, asynchronous processing and production reliability.' },
  { role: 'Senior Java Developer', company: 'Capgemini', time: '2025 – 2026', description: 'Worked on high-volume financial processing. Used Java virtual threads and MongoDB bulk writes to reduce batch runtimes for millions of records.' },
  { role: 'Head of Web Systems / Technical Lead', company: 'Advocacia-Geral da União (AGU)', time: '2024 – present', description: 'Lead a team of more than six across Python, Flask, React and DevOps. Build and maintain tools for legal and administrative workflows.' },
  { role: 'Salesforce Developer', company: 'BRF-Consulting', time: '2023 – 2024', description: 'Built Salesforce solutions and joined client meetings in English during a short engagement with a US-based team.' },
  { role: 'Software Development Intern', company: 'AGU', time: '2022 – 2023', description: 'Built a Python desktop automation and email integration to help distribute thousands of incoming cases each week.' },
  { role: 'Founder / Software Developer', company: 'SASTify', time: '2019 – 2024', description: 'Built SaaS products for metal recycling operations and logistics, integrating geolocation, payments and administrative workflows.' },
]

export const education = [
  { title: 'Software Engineering', school: 'Cruzeiro do Sul Virtual', status: 'Second undergraduate degree · in progress' },
  { title: 'MBA in Process Automation with AI', school: 'Cruzeiro do Sul Virtual', status: 'In progress' },
  { title: 'Postgraduate studies in Business Intelligence', school: '', status: 'Completed' },
  { title: 'Computer Science', school: 'Universidade Católica de Brasília', status: 'Undergraduate studies' },
  { title: 'Connecting MongoDB to Java', school: 'MongoDB University', status: 'Course completion · 2026' },
]

export const stack = [
  { title: 'Backend', items: ['Java', 'Spring Boot', 'Python', 'Flask', 'Node.js', 'Microservices', 'REST APIs', 'Java virtual threads'] },
  { title: 'Data & messaging', items: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'Kafka', 'Azure Service Bus'] },
  { title: 'Frontend', items: ['React', 'Next.js', 'Angular', 'TypeScript', 'JavaScript'] },
  { title: 'Cloud & delivery', items: ['Azure', 'Azure Blob Storage', 'AWS S3', 'Docker', 'Kubernetes', 'Argo CD', 'CI/CD'] },
]

export const projects = [
  { id: 'distribution', title: 'Weekly case distribution', category: 'Automation', kind: 'Professional case', outcome: 'Same-day distribution for thousands of weekly cases', description: 'Replaced a manual distribution workflow with a Python desktop tool and email integration. An operator can run the tool and verify the output on the same day.', tags: ['Python', 'Automation'], foot: 'Internal tooling; source not shared.' },
  { id: 'processing', title: 'High-volume financial processing', category: 'Backend', kind: 'Professional case', outcome: 'Much shorter runtimes for multi-million-record batches', description: 'Used Java virtual threads and MongoDB bulk inserts to improve processing of millions of financial records.', tags: ['Java', 'MongoDB', 'Concurrency'], foot: 'Client and internal implementation omitted.' },
  { id: 'uml', title: 'UML evaluation harness', category: 'Research', kind: 'Exploratory study', outcome: '24 matched comparisons in the pilot', description: 'Designed a reproducible pilot to compare feedback strategies for LLM-generated UML diagrams. Independent semantic evaluation is planned; the pilot does not establish an advantage over generic revision.', tags: ['UML', 'LLMs', 'Evaluation'], foot: 'Manuscript in development; not a publication.' },
  { id: 'ticket', title: 'Ticket management API', category: 'Backend', kind: 'Public code', outcome: 'Java API with object storage', description: 'An API for ticket-site management with an AWS S3 integration.', tags: ['Java', 'AWS S3'], code: 'https://github.com/GabriellMatias/got_to_ticket-API' },
  { id: 'container', title: 'Docker manager', category: 'Backend', kind: 'Public code', outcome: 'Container management coding challenge', description: 'A Java project exploring how to manage Docker containers for a technical challenge.', tags: ['Java', 'Docker'], code: 'https://github.com/GabriellMatias/StoneChallengerDockerManager' },
  { id: 'community', title: 'Vicentinos app', category: 'Frontend', kind: 'Public code', outcome: 'A community application in TypeScript', description: 'A web project for a Vincentian community group.', tags: ['TypeScript', 'Web'], code: 'https://github.com/GabriellMatias/vicentinos_app' },
  { id: 'task', title: 'Enterprise task management', category: 'Frontend', kind: 'Public code', outcome: 'Task management UI', description: 'An Angular interface for organizing and managing tasks.', tags: ['Angular', 'TypeScript'], code: 'https://github.com/GabriellMatias/enterprise-task-management' },
] as const
