export interface Skill {
  id: string;
  number: string;
  name: string;
  description: string;
  category: 'frontend' | 'styling' | 'backend' | 'tools' | 'analytics';
  iconColor: string;
  badge: string;
  progress: number;
}

export const skillsData: Skill[] = [
  {
    id: 'html',
    number: '01',
    name: 'HTML',
    description: 'Semantic structure for accessible web pages.',
    category: 'frontend',
    iconColor: '#E44D26',
    badge: 'HTML5',
    progress: 95
  },
  {
    id: 'css',
    number: '02',
    name: 'CSS',
    description: 'Styling, layouts, responsive interfaces, and visual effects.',
    category: 'styling',
    iconColor: '#264DE4',
    badge: 'CSS3',
    progress: 90
  },
  {
    id: 'javascript',
    number: '03',
    name: 'JavaScript',
    description: 'Dynamic behavior, application logic, and interactive features.',
    category: 'frontend',
    iconColor: '#F7DF1E',
    badge: 'ES6+',
    progress: 88
  },
  {
    id: 'bootstrap',
    number: '04',
    name: 'Bootstrap',
    description: 'Responsive layouts and reusable interface components.',
    category: 'styling',
    iconColor: '#7952B3',
    badge: 'V5',
    progress: 85
  },
  {
    id: 'tailwind',
    number: '05',
    name: 'Tailwind CSS',
    description: 'Utility-first styling for flexible, custom interfaces.',
    category: 'styling',
    iconColor: '#06B6D4',
    badge: 'CSS',
    progress: 90
  },
  {
    id: 'react',
    number: '06',
    name: 'React',
    description: 'Reusable components and interactive user interfaces.',
    category: 'frontend',
    iconColor: '#61DAFB',
    badge: 'Library',
    progress: 88
  },
  {
    id: 'firebase',
    number: '07',
    name: 'Firebase',
    description: 'Backend services such as authentication, data storage, and hosting where configured.',
    category: 'backend',
    iconColor: '#FFCA28',
    badge: 'BaaS',
    progress: 80
  },
  {
    id: 'supabase',
    number: '08',
    name: 'Supabase',
    description: 'Backend services built around PostgreSQL, with database and authentication capabilities.',
    category: 'backend',
    iconColor: '#3ECF8E',
    badge: 'SQL / BaaS',
    progress: 78
  },
  {
    id: 'postgresql',
    number: '09',
    name: 'PostgreSQL',
    description: 'Relational database design, SQL queries, indexing, and scalable data modeling.',
    category: 'backend',
    iconColor: '#336791',
    badge: 'SQL',
    progress: 82
  },
  {
    id: 'typescript',
    number: '10',
    name: 'TypeScript',
    description: 'Type-safe JavaScript for scalable, maintainable web applications.',
    category: 'frontend',
    iconColor: '#3178C6',
    badge: 'TS',
    progress: 85
  },
  {
    id: 'github',
    number: '11',
    name: 'GitHub',
    description: 'Version control, collaborative workflows, and CI/CD repository management.',
    category: 'tools',
    iconColor: '#FFFFFF',
    badge: 'GIT',
    progress: 88
  },
  {
    id: 'vercel',
    number: '12',
    name: 'Vercel',
    description: 'Fast global edge deployments, previews, and production web hosting.',
    category: 'tools',
    iconColor: '#FFFFFF',
    badge: 'CLOUD',
    progress: 86
  },
  {
    id: 'excel',
    number: '13',
    name: 'Microsoft Excel',
    description: 'Advanced formulas, pivot tables, data cleaning, and financial modeling.',
    category: 'analytics',
    iconColor: '#217346',
    badge: 'XLS',
    progress: 92
  },
  {
    id: 'powerbi',
    number: '14',
    name: 'Power BI',
    description: 'Interactive business intelligence dashboards, DAX, and visual data storytelling.',
    category: 'analytics',
    iconColor: '#F2C811',
    badge: 'BI',
    progress: 88
  }
];
