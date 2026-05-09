export interface ProjectDetail {
  slug: string;
  categoryKey: string;
  titleKey: string;
  summaryKey: string;
  overviewKey: string;
  roleKey: string;
  technologies: string[];
  highlightKeys: string[];
  challengeKeys: string[];
  outcomeKey: string;
}

export const PROJECTS: ProjectDetail[] = [
  {
    slug: 'bulk-data-transfer-system',
    categoryKey: 'projectData.categories.dataEngineering',
    titleKey: 'projectData.bulkDataTransferSystem.title',
    summaryKey: 'projectData.bulkDataTransferSystem.summary',
    overviewKey: 'projectData.bulkDataTransferSystem.overview',
    roleKey: 'projectData.bulkDataTransferSystem.role',
    technologies: ['ASP.NET', 'C#', 'SQL Server', 'Stored Procedures', 'TVP'],
    highlightKeys: [
      'projectData.bulkDataTransferSystem.highlights.one',
      'projectData.bulkDataTransferSystem.highlights.two',
      'projectData.bulkDataTransferSystem.highlights.three',
      'projectData.bulkDataTransferSystem.highlights.four'
    ],
    challengeKeys: [
      'projectData.bulkDataTransferSystem.challenges.one',
      'projectData.bulkDataTransferSystem.challenges.two',
      'projectData.bulkDataTransferSystem.challenges.three'
    ],
    outcomeKey: 'projectData.bulkDataTransferSystem.outcome'
  },
  {
    slug: 'finance-report-generator',
    categoryKey: 'projectData.categories.reporting',
    titleKey: 'projectData.financeReportGenerator.title',
    summaryKey: 'projectData.financeReportGenerator.summary',
    overviewKey: 'projectData.financeReportGenerator.overview',
    roleKey: 'projectData.financeReportGenerator.role',
    technologies: ['ASP.NET', 'C#', 'EPPlus', 'SQL Server', 'Excel Reporting'],
    highlightKeys: [
      'projectData.financeReportGenerator.highlights.one',
      'projectData.financeReportGenerator.highlights.two',
      'projectData.financeReportGenerator.highlights.three',
      'projectData.financeReportGenerator.highlights.four'
    ],
    challengeKeys: [
      'projectData.financeReportGenerator.challenges.one',
      'projectData.financeReportGenerator.challenges.two',
      'projectData.financeReportGenerator.challenges.three'
    ],
    outcomeKey: 'projectData.financeReportGenerator.outcome'
  },
  {
    slug: 'farmer-management-system',
    categoryKey: 'projectData.categories.operations',
    titleKey: 'projectData.farmerManagementSystem.title',
    summaryKey: 'projectData.farmerManagementSystem.summary',
    overviewKey: 'projectData.farmerManagementSystem.overview',
    roleKey: 'projectData.farmerManagementSystem.role',
    technologies: ['ASP.NET Web Forms', 'C#', 'SQL Server', 'HTML', 'CSS'],
    highlightKeys: [
      'projectData.farmerManagementSystem.highlights.one',
      'projectData.farmerManagementSystem.highlights.two',
      'projectData.farmerManagementSystem.highlights.three',
      'projectData.farmerManagementSystem.highlights.four'
    ],
    challengeKeys: [
      'projectData.farmerManagementSystem.challenges.one',
      'projectData.farmerManagementSystem.challenges.two',
      'projectData.farmerManagementSystem.challenges.three'
    ],
    outcomeKey: 'projectData.farmerManagementSystem.outcome'
  }
];
