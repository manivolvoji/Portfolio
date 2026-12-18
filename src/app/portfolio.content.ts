/** Static content for the editorial home page. Long-form copy lives in translations.ts. */

export type StackGroup = 'backend' | 'data' | 'frontend' | 'practice';

export interface StackItem {
  label: string;
  group: StackGroup;
}

export const STACK_GROUPS: { id: StackGroup; label: string }[] = [
  { id: 'backend', label: 'Backend' },
  { id: 'data', label: 'Data & Reporting' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'practice', label: 'Practice & Tools' }
];

export const STACK: StackItem[] = [
  { label: 'ASP.NET', group: 'backend' },
  { label: '.NET Core', group: 'backend' },
  { label: 'C#', group: 'backend' },
  { label: 'ASP.NET MVC', group: 'backend' },
  { label: 'Web Forms', group: 'backend' },
  { label: 'REST APIs', group: 'backend' },
  { label: 'SQL Server', group: 'data' },
  { label: 'Stored Procedures', group: 'data' },
  { label: 'Table-Valued Params', group: 'data' },
  { label: 'EPPlus', group: 'data' },
  { label: 'Excel Reporting', group: 'data' },
  { label: 'Bulk Data', group: 'data' },
  { label: 'Angular', group: 'frontend' },
  { label: 'TypeScript', group: 'frontend' },
  { label: 'JavaScript', group: 'frontend' },
  { label: 'HTML', group: 'frontend' },
  { label: 'CSS', group: 'frontend' },
  { label: 'Bootstrap', group: 'frontend' },
  { label: 'MVC Pattern', group: 'practice' },
  { label: 'Clean Architecture', group: 'practice' },
  { label: 'Git', group: 'practice' },
  { label: 'Validation', group: 'practice' }
];

export const FOCUS = [
  {
    title: 'Backend Architecture',
    body: 'ASP.NET and C# services with clear layers, so business rules stay readable and easy to change.'
  },
  {
    title: 'Bulk Data Processing',
    body: 'Table-valued parameters and stored procedures that move large datasets quickly and safely.'
  },
  {
    title: 'Dynamic Reporting',
    body: 'Trial Balance and P&L reports generated with EPPlus, formatted and ready for finance teams.'
  },
  {
    title: 'Angular Frontends',
    body: 'Practical, fast interfaces for business users who live in data-entry screens all day.'
  }
];

export const HERO_FOCUS = ['ASP.NET & MVC', 'C# / .NET Core', 'Angular', 'SQL Server', 'Bulk Data & Reports'];

export const CONTACT = {
  email: 'manivolvoji@gmail.com',
  phone: '8096094718',
  phoneDisplay: '+91 80960 94718'
};
