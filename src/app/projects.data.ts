export interface ProjectDetail {
  slug: string;
  categoryKey: string;
  titleKey: string;
  summaryKey: string;
  overviewKey: string;
  roleKey: string;
  technologies: string[];
  highlightKeys: string[];
  outcomeKey: string;
}

export const PROJECTS: ProjectDetail[] = [
  {
    slug: 'finance-module',
    categoryKey: 'projectData.categories.finance',
    titleKey: 'projectData.financeModule.title',
    summaryKey: 'projectData.financeModule.summary',
    overviewKey: 'projectData.financeModule.overview',
    roleKey: 'projectData.financeModule.role',
    technologies: ['C#', 'ASP.NET Core Web API', 'Angular', 'Stored Procedures', 'REST APIs'],
    highlightKeys: [
      'projectData.financeModule.highlights.one',
      'projectData.financeModule.highlights.two',
      'projectData.financeModule.highlights.three',
      'projectData.financeModule.highlights.four'
    ],
    outcomeKey: 'projectData.financeModule.outcome'
  },
  {
    slug: 'revalpos',
    categoryKey: 'projectData.categories.pointOfSale',
    titleKey: 'projectData.revalPos.title',
    summaryKey: 'projectData.revalPos.summary',
    overviewKey: 'projectData.revalPos.overview',
    roleKey: 'projectData.revalPos.role',
    technologies: ['C#', 'ASP.NET Core Web API', 'Angular', 'Stored Procedures', 'REST APIs'],
    highlightKeys: [
      'projectData.revalPos.highlights.one',
      'projectData.revalPos.highlights.two',
      'projectData.revalPos.highlights.three',
      'projectData.revalPos.highlights.four'
    ],
    outcomeKey: 'projectData.revalPos.outcome'
  },
  {
    slug: 'client-applications',
    categoryKey: 'projectData.categories.clientWork',
    titleKey: 'projectData.clientApps.title',
    summaryKey: 'projectData.clientApps.summary',
    overviewKey: 'projectData.clientApps.overview',
    roleKey: 'projectData.clientApps.role',
    technologies: ['C#', '.NET Core', 'Angular', 'SQL Server', 'PostgreSQL', 'MySQL'],
    highlightKeys: [
      'projectData.clientApps.highlights.one',
      'projectData.clientApps.highlights.two',
      'projectData.clientApps.highlights.three'
    ],
    outcomeKey: 'projectData.clientApps.outcome'
  },
  {
    slug: 'tuition-centre',
    categoryKey: 'projectData.categories.education',
    titleKey: 'projectData.tuitions.title',
    summaryKey: 'projectData.tuitions.summary',
    overviewKey: 'projectData.tuitions.overview',
    roleKey: 'projectData.tuitions.role',
    technologies: ['C#', 'ASP.NET Core 8 Web API', 'Angular', 'MySQL', 'Stored Procedures', 'JWT'],
    highlightKeys: [
      'projectData.tuitions.highlights.one',
      'projectData.tuitions.highlights.two',
      'projectData.tuitions.highlights.three',
      'projectData.tuitions.highlights.four'
    ],
    outcomeKey: 'projectData.tuitions.outcome'
  }
];
