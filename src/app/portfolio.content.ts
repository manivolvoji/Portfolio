/** Static content for the editorial home page. Long-form copy lives in translations.ts. */

export type StackGroup = 'backend' | 'data' | 'frontend' | 'practice';

export interface StackItem {
  label: string;
  group: StackGroup;
}

export const STACK_GROUPS: { id: StackGroup; label: string }[] = [
  { id: 'backend', label: 'Backend' },
  { id: 'data', label: 'Databases' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'practice', label: 'Tools & Practice' }
];

export const STACK: StackItem[] = [
  { label: 'C#', group: 'backend' },
  { label: '.NET Core', group: 'backend' },
  { label: 'ASP.NET Core', group: 'backend' },
  { label: 'ASP.NET Core Web API', group: 'backend' },
  { label: 'RESTful APIs', group: 'backend' },
  { label: 'LINQ', group: 'backend' },
  { label: 'SQL Server', group: 'data' },
  { label: 'PostgreSQL', group: 'data' },
  { label: 'MySQL', group: 'data' },
  { label: 'Stored Procedures', group: 'data' },
  { label: 'Query Optimization', group: 'data' },
  { label: 'Angular', group: 'frontend' },
  { label: 'TypeScript', group: 'frontend' },
  { label: 'HTML', group: 'frontend' },
  { label: 'CSS', group: 'frontend' },
  { label: 'Git', group: 'practice' },
  { label: 'End-to-end features', group: 'practice' },
  { label: 'Defect fixing', group: 'practice' },
  { label: 'API & DB coordination', group: 'practice' }
];

export const FOCUS = [
  {
    title: 'REST APIs',
    body: 'RESTful APIs in C# with .NET Core and ASP.NET Core Web API for Finance and point-of-sale applications.'
  },
  {
    title: 'Angular Frontends',
    body: 'Angular features connected to backend APIs, so a workflow runs from the screen through the API to the database.'
  },
  {
    title: 'Database Work',
    body: 'Database objects, queries and stored procedures, written and optimized across SQL Server, PostgreSQL and MySQL.'
  },
  {
    title: 'End-to-End Modules',
    body: 'Whole modules delivered on my own, like the Finance module: its features, database logic and APIs.'
  }
];

export const EXPERIENCE = [
  {
    period: 'Sep 2023 – Present',
    role: '.NET Developer',
    company: 'Revalsys Technologies',
    summary: 'Finance and RevalPOS business applications, plus VST, IIB, Fossile, Belstar and a hotel website.',
    tag: 'Full stack'
  }
];

export const ACHIEVEMENTS = [
  { title: 'Best Employee', body: 'Best Employee award for Finance website creation at Revalsys Technologies.' },
  { title: 'Finance Module', body: 'Completed the full Finance module independently.' }
];

export const CONTACT = {
  email: 'manivolvoji@gmail.com',
  phone: '8096094718',
  phoneDisplay: '+91 80960 94718',
  location: 'Hyderabad, Telangana, India',
  noticePeriod: '2 months'
};
