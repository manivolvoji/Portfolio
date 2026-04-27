export interface ProjectDetail {
  slug: string;
  category: string;
  title: string;
  summary: string;
  overview: string;
  role: string;
  technologies: string[];
  highlights: string[];
  challenges: string[];
  outcome: string;
}

export const PROJECTS: ProjectDetail[] = [
  {
    slug: 'bulk-data-transfer-system',
    category: 'Data Engineering',
    title: 'Bulk Data Transfer System',
    summary: 'Designed a high-performance migration flow using table-valued parameters and stored procedures to process large volumes of data efficiently.',
    overview: 'This project focused on moving large business datasets from source systems into SQL Server with speed, accuracy, and reduced manual work. The main goal was to avoid slow row-by-row inserts and create a reliable bulk upload process for enterprise data operations.',
    role: 'Designed backend processing flow, optimized SQL operations, and supported end-to-end bulk import execution for enterprise usage.',
    technologies: ['ASP.NET', 'C#', 'SQL Server', 'Stored Procedures', 'TVP'],
    highlights: [
      'Implemented table-valued parameter based bulk insert workflows.',
      'Reduced processing time compared to traditional row-level inserts.',
      'Added validation checks before committing large datasets.',
      'Improved reliability for repeated migration activities.'
    ],
    challenges: [
      'Handling large data volumes without performance degradation.',
      'Maintaining transaction safety for partial or invalid uploads.',
      'Ensuring the process was reusable for different datasets.'
    ],
    outcome: 'The solution delivered faster and more stable enterprise data migration, helping reduce manual effort and improving operational confidence for bulk uploads.'
  },
  {
    slug: 'finance-report-generator',
    category: 'Reporting',
    title: 'Finance Report Generator',
    summary: 'Built automated Excel-based reports with EPPlus for Trial Balance and Profit & Loss reporting, reducing manual reporting effort.',
    overview: 'This reporting system was created to automate finance document generation and reduce dependency on manual spreadsheet preparation. It generated structured Excel outputs for core business reports with consistent formatting and accurate calculations.',
    role: 'Built reporting logic, generated Excel outputs using EPPlus, and aligned report content with business reporting requirements.',
    technologies: ['ASP.NET', 'C#', 'EPPlus', 'SQL Server', 'Excel Reporting'],
    highlights: [
      'Generated Trial Balance and Profit & Loss reports automatically.',
      'Applied structured Excel formatting and reusable templates.',
      'Reduced manual report preparation time for finance teams.',
      'Improved consistency and repeatability of monthly reporting.'
    ],
    challenges: [
      'Handling large financial datasets with proper grouping and totals.',
      'Matching output format expectations from business users.',
      'Keeping report generation fast and dependable.'
    ],
    outcome: 'The project improved reporting efficiency, reduced repetitive manual work, and produced cleaner, business-ready Excel documents on demand.'
  },
  {
    slug: 'farmer-management-system',
    category: 'Operations',
    title: 'Farmer Management System',
    summary: 'Developed dynamic data entry and record management screens using ASP.NET Web Forms for handling operational workflows.',
    overview: 'This system supported operational data entry, tracking, and record maintenance for farmer-related workflows. The goal was to make daily operations easier through guided forms, stored records, and efficient data updates.',
    role: 'Developed data entry modules, integrated backend storage, and supported dynamic form behavior for day-to-day business operations.',
    technologies: ['ASP.NET Web Forms', 'C#', 'SQL Server', 'HTML', 'CSS'],
    highlights: [
      'Created dynamic forms for structured operational data entry.',
      'Enabled record maintenance and update workflows.',
      'Improved usability for repetitive business data handling.',
      'Supported organized storage and retrieval of farmer records.'
    ],
    challenges: [
      'Designing forms that stayed simple for frequent users.',
      'Managing validation and record updates without breaking workflow.',
      'Keeping the system flexible for changing operational requirements.'
    ],
    outcome: 'The final system made data entry more manageable, improved record visibility, and supported smoother operational processes for business users.'
  }
];

