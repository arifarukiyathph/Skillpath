/**
 * SkillPath Central Data File
 * ---------------------------
 * Edit this file to add or customize career roles, skills, importance weights,
 * free learning resources, and recommended portfolio projects.
 */

export type AccentTone = 'primary' | 'secondary';
export type SkillImportance = 'High' | 'Medium' | 'Low';
export type ResourceType = 'YouTube' | 'Official Docs' | 'Free Course';

/** Weights used to compute readiness match percentage (High > Medium > Low). */
export const IMPORTANCE_WEIGHTS: Record<SkillImportance, number> = {
  High: 3,
  Medium: 2,
  Low: 1,
};

/** Sort rank so High priority skills always appear first. */
export const IMPORTANCE_ORDER: Record<SkillImportance, number> = {
  High: 0,
  Medium: 1,
  Low: 2,
};

export interface RoadmapResource {
  type: ResourceType;
  title: string;
  url: string;
}

export interface SkillItem {
  id: string;
  name: string;
  gapTitle: string;
  description: string;
  gapReason: string;
  category: string;
  categoryTone: AccentTone;
  importance: SkillImportance;
  defaultChecked: boolean;
  jdKeywords: string[];
  jdLabel: string;
  roadmapSummary: string;
  resources: RoadmapResource[];
}

export interface RecommendedProject {
  id: string;
  title: string;
  icon: string;
  iconTone: AccentTone;
  /** References SkillItem.id values inside this role so projects rank dynamically by missing skills. */
  coversSkillIds: string[];
  skills: { label: string; skillId?: string }[];
  whatYouBuild: string;
  whatYouLearn: string;
  milestone: string;
  hours: string;
  starterSteps: string[];
  folderHint: string;
}

export interface CareerTrack {
  id: string;
  name: string;
  icon: string;
  accent: AccentTone;
  previewSkills: string[];
  skills: SkillItem[];
  projects: RecommendedProject[];
  capstoneResources: RoadmapResource[];
  sampleJd: string;
}

export interface GlobalSkillCatalogEntry {
  id: string;
  label: string;
  keywords: string[];
}

export const CAREER_TRACKS: CareerTrack[] = [
  // =========================================================================
  // 1. PYTHON DEVELOPER (8 skills)
  // =========================================================================
  {
    id: 'python-developer',
    name: 'Python Developer',
    icon: 'terminal',
    accent: 'primary',
    previewSkills: ['Python Basics', 'OOP', 'SQL', 'REST APIs', 'Flask'],
    skills: [
      {
        id: 'python-basics',
        name: 'Python Basics',
        gapTitle: 'Python Fundamentals & Data Structures',
        description: 'Variables, loops, lists, dictionaries, and string handling',
        gapReason: 'Core requirement for every fresher coding round and technical screening.',
        category: 'Foundation',
        categoryTone: 'primary',
        importance: 'High',
        defaultChecked: true,
        jdKeywords: ['python'],
        jdLabel: 'Python',
        roadmapSummary:
          'Master Python syntax, control flow, lists, sets, dictionaries, list comprehensions, and exception handling.',
        resources: [
          {
            type: 'YouTube',
            title: 'Python for Beginners Full Course (freeCodeCamp)',
            url: 'https://www.youtube.com/watch?v=rfscVS0vtbw',
          },
          {
            type: 'Official Docs',
            title: 'The Official Python 3 Tutorial',
            url: 'https://docs.python.org/3/tutorial/index.html',
          },
          {
            type: 'Free Course',
            title: 'CS50P: Programming with Python',
            url: 'https://cs50.harvard.edu/python/',
          },
        ],
      },
      {
        id: 'functions',
        name: 'Functions',
        gapTitle: 'Python Functions & Modular Code',
        description: 'Arguments, return values, lambda expressions, and modules',
        gapReason: 'Needed to write clean, reusable helper logic in interviews and projects.',
        category: 'Foundation',
        categoryTone: 'primary',
        importance: 'High',
        defaultChecked: true,
        jdKeywords: ['function', 'functions'],
        jdLabel: 'Functions',
        roadmapSummary:
          'Practice *args/**kwargs, pure functions, closures, decorators, and organizing code across modules and packages.',
        resources: [
          {
            type: 'YouTube',
            title: 'Corey Schafer: Python Functions',
            url: 'https://www.youtube.com/watch?v=9Os0o3wzS_I',
          },
          {
            type: 'Official Docs',
            title: 'Python Docs: Defining Functions',
            url: 'https://docs.python.org/3/tutorial/controlflow.html#defining-functions',
          },
          {
            type: 'Free Course',
            title: 'Real Python: Defining Your Own Functions',
            url: 'https://realpython.com/defining-your-own-python-function/',
          },
        ],
      },
      {
        id: 'oop',
        name: 'OOP',
        gapTitle: 'Object-Oriented Programming (OOP)',
        description: 'Classes, objects, inheritance, and encapsulation',
        gapReason: 'Asked in most fresher Python interviews and required for structuring Flask apps.',
        category: 'Core',
        categoryTone: 'secondary',
        importance: 'High',
        defaultChecked: false,
        jdKeywords: ['oop', 'object-oriented', 'object oriented'],
        jdLabel: 'OOP',
        roadmapSummary:
          'Learn classes, objects, constructors, inheritance, and magic methods to write clean, reusable Python code.',
        resources: [
          {
            type: 'YouTube',
            title: 'Corey Schafer OOP Series',
            url: 'https://www.youtube.com/watch?v=ZDa-Z5JzLYM',
          },
          {
            type: 'Official Docs',
            title: 'Python.org Classes Guide',
            url: 'https://docs.python.org/3/tutorial/classes.html',
          },
          {
            type: 'Free Course',
            title: 'freeCodeCamp Python OOP',
            url: 'https://www.freecodecamp.org/learn',
          },
        ],
      },
      {
        id: 'sql',
        name: 'SQL',
        gapTitle: 'SQL & Relational Databases',
        description: 'SELECT queries, JOINs, GROUP BY, and table design',
        gapReason: 'Backend roles test practical SQL querying and schema modeling early.',
        category: 'Database',
        categoryTone: 'secondary',
        importance: 'High',
        defaultChecked: true,
        jdKeywords: ['sql', 'relational database', 'postgresql', 'sqlite', 'mysql'],
        jdLabel: 'SQL',
        roadmapSummary:
          'Strengthen joins, subqueries, aggregations, and connecting Python apps to SQLite and PostgreSQL.',
        resources: [
          {
            type: 'YouTube',
            title: 'SQL Full Database Course',
            url: 'https://www.youtube.com/watch?v=HXV3zeQKqGY',
          },
          {
            type: 'Official Docs',
            title: 'PostgreSQL Tutorial Docs',
            url: 'https://www.postgresql.org/docs/current/tutorial.html',
          },
          {
            type: 'Free Course',
            title: 'SQLBolt Interactive Lessons',
            url: 'https://sqlbolt.com/',
          },
        ],
      },
      {
        id: 'git-github',
        name: 'Git and GitHub',
        gapTitle: 'Git & GitHub Workflows',
        description: 'Commits, branches, pull requests, and merge workflows',
        gapReason: 'Essential for collaborating on team repositories and showcasing portfolio projects.',
        category: 'Workflow',
        categoryTone: 'primary',
        importance: 'Medium',
        defaultChecked: true,
        jdKeywords: ['git', 'github', 'version control'],
        jdLabel: 'Git & GitHub',
        roadmapSummary:
          'Practice branching, resolving merge conflicts, writing clean commit messages, and opening pull requests.',
        resources: [
          {
            type: 'YouTube',
            title: 'Git and GitHub for Beginners (freeCodeCamp)',
            url: 'https://www.youtube.com/watch?v=RGOj5yH7evk',
          },
          {
            type: 'Official Docs',
            title: 'GitHub Quickstart Documentation',
            url: 'https://docs.github.com/en/get-started',
          },
          {
            type: 'Free Course',
            title: 'Learn Git Branching Interactive',
            url: 'https://learngitbranching.js.org/',
          },
        ],
      },
      {
        id: 'rest-apis',
        name: 'REST APIs',
        gapTitle: 'REST APIs & HTTP',
        description: 'HTTP methods, JSON payloads, status codes, and Postman',
        gapReason: 'Essential for building backend endpoints, handling JSON, and connecting frontends.',
        category: 'Backend',
        categoryTone: 'secondary',
        importance: 'High',
        defaultChecked: false,
        jdKeywords: ['rest api', 'rest apis', 'restful', 'http', 'postman'],
        jdLabel: 'REST APIs',
        roadmapSummary:
          'Understand GET/POST/PUT/DELETE, JSON serialization, status codes, and testing endpoints with Postman.',
        resources: [
          {
            type: 'YouTube',
            title: 'RESTful APIs in 100 Seconds & Beyond',
            url: 'https://www.youtube.com/watch?v=-MTSQjw5DrM',
          },
          {
            type: 'Official Docs',
            title: 'MDN Web Docs: HTTP Overview',
            url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview',
          },
          {
            type: 'Free Course',
            title: 'Postman API Fundamentals Student Expert',
            url: 'https://academy.postman.com/',
          },
        ],
      },
      {
        id: 'flask',
        name: 'Flask',
        gapTitle: 'Flask Web Framework',
        description: 'Routing, templates, blueprints, and database integration',
        gapReason: 'Lightweight Python framework ideal for building portfolio APIs and CRUD backends.',
        category: 'Framework',
        categoryTone: 'secondary',
        importance: 'Medium',
        defaultChecked: false,
        jdKeywords: ['flask'],
        jdLabel: 'Flask',
        roadmapSummary:
          'Build and deploy a complete CRUD backend with Flask routes, Jinja templates, and SQLAlchemy.',
        resources: [
          {
            type: 'YouTube',
            title: 'Python Flask Full Tutorial',
            url: 'https://www.youtube.com/watch?v=dam0GPOAvVI',
          },
          {
            type: 'Official Docs',
            title: 'Flask Quickstart Docs',
            url: 'https://flask.palletsprojects.com/en/latest/quickstart/',
          },
          {
            type: 'Free Course',
            title: 'CS50 Web Flask Module',
            url: 'https://cs50.harvard.edu/web/',
          },
        ],
      },
      {
        id: 'pytest',
        name: 'Unit Testing (pytest)',
        gapTitle: 'Unit Testing with pytest',
        description: 'Test functions, assertions, fixtures, and mocking API calls',
        gapReason: 'Great bonus skill that demonstrates production-ready coding habits to interviewers.',
        category: 'Testing',
        categoryTone: 'primary',
        importance: 'Low',
        defaultChecked: false,
        jdKeywords: ['pytest', 'unit test', 'unit testing'],
        jdLabel: 'pytest',
        roadmapSummary:
          'Write repeatable automated tests with pytest assertions, fixtures, parametrize, and mock responses.',
        resources: [
          {
            type: 'YouTube',
            title: 'Pytest Full Tutorial (freeCodeCamp)',
            url: 'https://www.youtube.com/watch?v=cHYq1MRoyI0',
          },
          {
            type: 'Official Docs',
            title: 'pytest Get Started Guide',
            url: 'https://docs.pytest.org/en/stable/getting-started.html',
          },
        ],
      },
    ],
    capstoneResources: [
      {
        type: 'Official Docs',
        title: 'GitHub Guide: Writing Great READMEs',
        url: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes',
      },
      {
        type: 'Official Docs',
        title: 'Render Free Python Web Service Docs',
        url: 'https://docs.render.com/deploy-flask',
      },
      {
        type: 'YouTube',
        title: 'How to Structure Python Projects Cleanly',
        url: 'https://www.youtube.com/watch?v=7t2alSnE2-I',
      },
    ],
    projects: [
      {
        id: 'py-proj-1',
        title: 'Student Management System',
        icon: 'school',
        iconTone: 'primary',
        coversSkillIds: ['oop', 'sql', 'git-github', 'python-basics'],
        skills: [
          { label: 'Python OOP', skillId: 'oop' },
          { label: 'SQLite', skillId: 'sql' },
          { label: 'Git & GitHub', skillId: 'git-github' },
        ],
        whatYouBuild:
          'A menu-driven Student and Course tracker backed by SQLite with search, GPA calculation, and CSV export.',
        whatYouLearn:
          'Structuring domain classes with OOP, writing parameterized SQL queries, and versioning clean commits.',
        milestone: 'Portfolio Build',
        hours: '~6 hrs',
        folderHint: 'student-manager/{models.py, database.py, cli.py, README.md}',
        starterSteps: [
          'Model Student and Course classes with validation methods and GPA aggregation.',
          'Create SQLite tables with foreign keys linking enrollments to students.',
          'Add CLI commands for add, search, grade update, and CSV report export.',
          'Push clean commits to GitHub with sample screenshots in the README.',
        ],
      },
      {
        id: 'py-proj-2',
        title: 'Expense Tracker REST API',
        icon: 'account_balance_wallet',
        iconTone: 'secondary',
        coversSkillIds: ['flask', 'rest-apis', 'sql', 'oop'],
        skills: [
          { label: 'Flask', skillId: 'flask' },
          { label: 'REST APIs', skillId: 'rest-apis' },
          { label: 'SQL', skillId: 'sql' },
        ],
        whatYouBuild:
          'A Flask JSON API for logging daily expenses, filtering by category, and summarizing monthly totals.',
        whatYouLearn:
          'Designing REST endpoints, validating JSON payloads, returning proper HTTP status codes, and testing in Postman.',
        milestone: 'Core Backend Build',
        hours: '~10 hrs',
        folderHint: 'expense-api/{app.py, routes.py, models.py, schema.sql}',
        starterSteps: [
          'Implement POST /expenses, GET /expenses, PUT /expenses/<id>, and DELETE /expenses/<id>.',
          'Add query parameters for category, date range, and monthly total summaries.',
          'Return consistent JSON error responses with proper HTTP 400 and 404 codes.',
          'Export a Postman collection JSON file into your repository for interviewers.',
        ],
      },
      {
        id: 'py-proj-3',
        title: 'Fresher Job Alert CLI',
        icon: 'work_history',
        iconTone: 'primary',
        coversSkillIds: ['rest-apis', 'pytest', 'functions', 'python-basics'],
        skills: [
          { label: 'REST APIs', skillId: 'rest-apis' },
          { label: 'Python', skillId: 'python-basics' },
          { label: 'pytest', skillId: 'pytest' },
        ],
        whatYouBuild:
          'A CLI utility that fetches public job feeds, filters entry-level Python listings, and stores deduplicated matches.',
        whatYouLearn:
          'Consuming external HTTP APIs reliably, modularizing parser functions, and writing automated pytest unit tests.',
        milestone: 'Capstone Bonus',
        hours: '~8 hrs',
        folderHint: 'job-alert-cli/{fetcher.py, parser.py, tests/test_parser.py}',
        starterSteps: [
          'Fetch JSON job feeds using requests with timeout and retry error handling.',
          'Filter listings by fresher keywords (0-1 years, intern, junior) and tech stack.',
          'Store deduplicated matches to a local JSON or SQLite history file.',
          'Write pytest unit tests using mocked API payloads to prove reliability.',
        ],
      },
      {
        id: 'py-proj-4',
        title: 'URL Shortener Web Service',
        icon: 'link',
        iconTone: 'secondary',
        coversSkillIds: ['flask', 'sql', 'pytest', 'git-github'],
        skills: [
          { label: 'Flask', skillId: 'flask' },
          { label: 'SQL', skillId: 'sql' },
          { label: 'pytest', skillId: 'pytest' },
        ],
        whatYouBuild:
          'A lightweight Flask web service that shortens long URLs, tracks click counts, and redirects visitors.',
        whatYouLearn:
          'HTTP 302 redirects, unique slug generation, database indexing, and end-to-end Flask test clients.',
        milestone: 'Web Backend Build',
        hours: '~7 hrs',
        folderHint: 'url-shortener/{app.py, db.py, tests/test_routes.py}',
        starterSteps: [
          'Generate collision-safe Base62 short codes and validate incoming URLs.',
          'Store URL mappings and increment click counters in SQLite.',
          'Write pytest tests covering valid redirects and 404 responses.',
        ],
      },
    ],
    sampleJd: `We are hiring a Junior Python Developer (0-1 years experience) to join our backend engineering team.

Requirements:
- Strong fundamentals in Python, functions, and Object-Oriented Programming (OOP)
- Experience building REST APIs using Flask
- Comfortable writing SQL queries and working with relational databases
- Familiarity with Git and GitHub for version control
- Basic knowledge of Docker is a plus`,
  },

  // =========================================================================
  // 2. DATA ANALYST (8 skills)
  // =========================================================================
  {
    id: 'data-analyst',
    name: 'Data Analyst',
    icon: 'analytics',
    accent: 'secondary',
    previewSkills: ['SQL', 'Excel', 'Python & Pandas', 'Power BI', 'Statistics'],
    skills: [
      {
        id: 'da-sql',
        name: 'SQL',
        gapTitle: 'SQL Querying & Window Functions',
        description: 'JOINs, CTEs, aggregations, and business KPI extraction',
        gapReason: 'The #1 technical test in almost every fresher Data Analyst interview.',
        category: 'Database',
        categoryTone: 'primary',
        importance: 'High',
        defaultChecked: true,
        jdKeywords: ['sql', 'mysql', 'postgresql', 'bigquery'],
        jdLabel: 'SQL',
        roadmapSummary:
          'Master multi-table joins, CTEs, window functions (RANK, ROW_NUMBER), and cohort retention queries.',
        resources: [
          {
            type: 'YouTube',
            title: 'SQL Full Database Course (freeCodeCamp)',
            url: 'https://www.youtube.com/watch?v=HXV3zeQKqGY',
          },
          {
            type: 'Official Docs',
            title: 'PostgreSQL Window Functions Tutorial',
            url: 'https://www.postgresql.org/docs/current/tutorial-window.html',
          },
          {
            type: 'Free Course',
            title: 'Mode Analytics SQL Tutorial',
            url: 'https://mode.com/sql-tutorial/',
          },
        ],
      },
      {
        id: 'da-excel',
        name: 'Excel',
        gapTitle: 'Advanced Excel & Pivot Tables',
        description: 'XLOOKUP, Pivot Tables, conditional formatting, and data validation',
        gapReason: 'Used daily by business analysts for quick ad-hoc modeling and stakeholder reports.',
        category: 'Foundation',
        categoryTone: 'primary',
        importance: 'High',
        defaultChecked: true,
        jdKeywords: ['excel', 'spreadsheet', 'pivot table', 'vlookup', 'xlookup'],
        jdLabel: 'Excel',
        roadmapSummary:
          'Practice lookup formulas, dynamic Pivot Tables, Power Query cleanup, and clean executive formatting.',
        resources: [
          {
            type: 'YouTube',
            title: 'Microsoft Excel Full Course (freeCodeCamp)',
            url: 'https://www.youtube.com/watch?v=Vl0H-qTclOg',
          },
          {
            type: 'Official Docs',
            title: 'Microsoft Excel Help & Training',
            url: 'https://support.microsoft.com/en-us/excel',
          },
        ],
      },
      {
        id: 'da-python-pandas',
        name: 'Python & Pandas',
        gapTitle: 'Python & Pandas Data Analysis',
        description: 'DataFrames, groupby aggregations, merging CSVs, and Jupyter notebooks',
        gapReason: 'Automates repetitive cleaning and lets you analyze large datasets beyond Excel limits.',
        category: 'Core',
        categoryTone: 'secondary',
        importance: 'High',
        defaultChecked: true,
        jdKeywords: ['python', 'pandas', 'jupyter'],
        jdLabel: 'Python & Pandas',
        roadmapSummary:
          'Use Pandas DataFrames for filtering, groupby summaries, date parsing, and merging multi-file datasets.',
        resources: [
          {
            type: 'Official Docs',
            title: 'Pandas 10 Minutes & User Guide',
            url: 'https://pandas.pydata.org/docs/user_guide/10min.html',
          },
          {
            type: 'Free Course',
            title: 'Kaggle Free Pandas Micro-Course',
            url: 'https://www.kaggle.com/learn/pandas',
          },
          {
            type: 'YouTube',
            title: 'Keith Galli Pandas Data Science Tutorial',
            url: 'https://www.youtube.com/watch?v=vmEHCJofslg',
          },
        ],
      },
      {
        id: 'da-powerbi',
        name: 'Power BI',
        gapTitle: 'Power BI & DAX Dashboards',
        description: 'Interactive visuals, DAX measures, data modeling, and drill-throughs',
        gapReason: 'Hiring managers look for clean executive dashboards that communicate insights clearly.',
        category: 'BI Tools',
        categoryTone: 'secondary',
        importance: 'High',
        defaultChecked: false,
        jdKeywords: ['power bi', 'powerbi', 'tableau', 'dax', 'dashboard'],
        jdLabel: 'Power BI',
        roadmapSummary:
          'Connect relational tables, write core DAX KPIs, and design clean multi-page business dashboards.',
        resources: [
          {
            type: 'YouTube',
            title: 'Power BI Full Beginner Course',
            url: 'https://www.youtube.com/watch?v=AGrl-H87pRU',
          },
          {
            type: 'Official Docs',
            title: 'Microsoft Learn Power BI Path',
            url: 'https://learn.microsoft.com/en-us/training/powerplatform/power-bi',
          },
        ],
      },
      {
        id: 'da-statistics',
        name: 'Statistics',
        gapTitle: 'Descriptive & Inferential Statistics',
        description: 'Distributions, hypothesis testing, correlation, and A/B test basics',
        gapReason: 'Frequently asked in case-study interviews to validate business recommendations.',
        category: 'Analytics',
        categoryTone: 'secondary',
        importance: 'Medium',
        defaultChecked: false,
        jdKeywords: ['statistics', 'statistical', 'a/b test', 'hypothesis'],
        jdLabel: 'Statistics',
        roadmapSummary:
          'Apply mean vs median, variance, p-values, confidence intervals, and A/B test interpretation.',
        resources: [
          {
            type: 'YouTube',
            title: 'StatQuest Statistics Fundamentals',
            url: 'https://www.youtube.com/c/joshstarmer',
          },
          {
            type: 'Free Course',
            title: 'Khan Academy Statistics & Probability',
            url: 'https://www.khanacademy.org/math/statistics-probability',
          },
        ],
      },
      {
        id: 'da-cleaning',
        name: 'Data Cleaning & EDA',
        gapTitle: 'Exploratory Data Analysis & Cleaning',
        description: 'Handling nulls, outlier detection, deduplication, and profiling',
        gapReason: 'Real-world datasets are messy; showing clean EDA pipelines sets portfolios apart.',
        category: 'Workflow',
        categoryTone: 'primary',
        importance: 'Medium',
        defaultChecked: false,
        jdKeywords: ['eda', 'data cleaning', 'exploratory'],
        jdLabel: 'Data Cleaning',
        roadmapSummary:
          'Profile messy CSVs, impute missing values responsibly, standardize dates/categories, and spot anomalies.',
        resources: [
          {
            type: 'Free Course',
            title: 'Kaggle Data Cleaning Micro-Course',
            url: 'https://www.kaggle.com/learn/data-cleaning',
          },
          {
            type: 'YouTube',
            title: 'Exploratory Data Analysis in Python',
            url: 'https://www.youtube.com/watch?v=xi0vhXFPegw',
          },
        ],
      },
      {
        id: 'da-viz',
        name: 'Data Storytelling & Charts',
        gapTitle: 'Visual Storytelling & Chart Design',
        description: 'Choosing clear charts, highlighting KPIs, and writing concise summaries',
        gapReason: 'Strong analysts turn numbers into clear decisions for non-technical stakeholders.',
        category: 'Communication',
        categoryTone: 'primary',
        importance: 'Medium',
        defaultChecked: true,
        jdKeywords: ['visualization', 'storytelling', 'matplotlib', 'seaborn'],
        jdLabel: 'Data Visualization',
        roadmapSummary:
          'Select effective chart types in Matplotlib/Seaborn or BI tools and pair visuals with concise takeaways.',
        resources: [
          {
            type: 'Free Course',
            title: 'Kaggle Data Visualization Course',
            url: 'https://www.kaggle.com/learn/data-visualization',
          },
          {
            type: 'Official Docs',
            title: 'Seaborn User Guide & Tutorial',
            url: 'https://seaborn.pydata.org/tutorial.html',
          },
        ],
      },
      {
        id: 'da-git',
        name: 'GitHub Portfolio Docs',
        gapTitle: 'Portfolio Documentation on GitHub',
        description: 'Organizing SQL scripts, notebooks, and dashboard snapshots clearly',
        gapReason: 'Well-documented GitHub projects let recruiters verify your analytical thinking fast.',
        category: 'Workflow',
        categoryTone: 'primary',
        importance: 'Low',
        defaultChecked: false,
        jdKeywords: ['git', 'github'],
        jdLabel: 'Git & GitHub',
        roadmapSummary:
          'Publish clean repositories with problem statements, methodology notes, SQL scripts, and dashboard images.',
        resources: [
          {
            type: 'Official Docs',
            title: 'GitHub Docs: Get Started',
            url: 'https://docs.github.com/en/get-started',
          },
          {
            type: 'YouTube',
            title: 'How to Build a Data Analyst Portfolio on GitHub',
            url: 'https://www.youtube.com/watch?v=rGx1QNdYzvs',
          },
        ],
      },
    ],
    capstoneResources: [
      {
        type: 'Free Course',
        title: 'Kaggle Datasets for Portfolio Projects',
        url: 'https://www.kaggle.com/datasets',
      },
      {
        type: 'Official Docs',
        title: 'Microsoft Power BI Publishing Guide',
        url: 'https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-upload-desktop-files',
      },
    ],
    projects: [
      {
        id: 'da-proj-1',
        title: 'E-Commerce Sales & Churn Dashboard',
        icon: 'monitoring',
        iconTone: 'secondary',
        coversSkillIds: ['da-powerbi', 'da-sql', 'da-excel', 'da-viz'],
        skills: [
          { label: 'Power BI', skillId: 'da-powerbi' },
          { label: 'SQL', skillId: 'da-sql' },
          { label: 'Excel', skillId: 'da-excel' },
        ],
        whatYouBuild:
          'An executive Power BI dashboard tracking regional revenue, repeat purchase cohorts, and customer churn.',
        whatYouLearn:
          'Star-schema data modeling, DAX KPI measures, SQL cohort extraction, and clear stakeholder storytelling.',
        milestone: 'BI Portfolio Build',
        hours: '~8 hrs',
        folderHint: 'ecommerce-analytics/{queries.sql, dashboard.pbix, insights.md}',
        starterSteps: [
          'Write SQL scripts to compute monthly GMV, average order value, and retention cohorts.',
          'Build a star schema in Power BI linking Orders, Customers, and Products.',
          'Create DAX measures for YoY growth and top-5 product contribution.',
          'Summarize 3 actionable business recommendations in your README.',
        ],
      },
      {
        id: 'da-proj-2',
        title: 'Marketing Campaign A/B Test Study',
        icon: 'query_stats',
        iconTone: 'primary',
        coversSkillIds: ['da-statistics', 'da-cleaning', 'da-python-pandas'],
        skills: [
          { label: 'Statistics', skillId: 'da-statistics' },
          { label: 'Data Cleaning', skillId: 'da-cleaning' },
          { label: 'Python & Pandas', skillId: 'da-python-pandas' },
        ],
        whatYouBuild:
          'A Jupyter notebook analyzing clickstream logs and evaluating landing page conversion lift with hypothesis tests.',
        whatYouLearn:
          'Cleaning duplicate event logs, running two-proportion z-tests, and communicating confidence intervals.',
        milestone: 'Analytics Case Study',
        hours: '~7 hrs',
        folderHint: 'ab-test-analysis/{analysis.ipynb, report.pdf, README.md}',
        starterSteps: [
          'Check sample ratio mismatch and remove duplicate session IDs.',
          'Run a two-proportion z-test using SciPy to compute p-value and lift.',
          'Segment results by device type and traffic source to uncover hidden effects.',
          'Document your launch vs hold recommendation in clear non-technical language.',
        ],
      },
      {
        id: 'da-proj-3',
        title: 'Campus Placement Trend Explorer',
        icon: 'insights',
        iconTone: 'secondary',
        coversSkillIds: ['da-cleaning', 'da-powerbi', 'da-git', 'da-viz'],
        skills: [
          { label: 'Data Cleaning', skillId: 'da-cleaning' },
          { label: 'Power BI', skillId: 'da-powerbi' },
          { label: 'GitHub Docs', skillId: 'da-git' },
        ],
        whatYouBuild:
          'A cleaned fresher hiring dataset and visual report showing branch-wise packages and top skill demands.',
        whatYouLearn:
          'Normalizing messy text fields, SQL verification queries, visual hierarchy, and GitHub portfolio publishing.',
        milestone: 'Capstone Bonus',
        hours: '~6 hrs',
        folderHint: 'placement-explorer/{clean_data.py, queries.sql, charts/}',
        starterSteps: [
          'Normalize salary bands and standardize company role titles in Pandas.',
          'Store cleaned records in SQLite and verify summary counts via SQL.',
          'Plot branch-wise median compensation and skill frequency charts.',
        ],
      },
    ],
    sampleJd: `We are looking for a Junior Data Analyst (Fresher / 0-1 years) to turn raw product data into clear business insights.

Requirements:
- Strong proficiency in SQL (JOINs, GROUP BY, CTEs) and Excel Pivot Tables
- Hands-on experience with Python and Pandas for data cleaning and exploratory analysis
- Experience building interactive dashboards in Power BI
- Solid grasp of basic Statistics and A/B test evaluation
- Good documentation habits using GitHub`,
  },

  // =========================================================================
  // 3. ML ENGINEER (8 skills)
  // =========================================================================
  {
    id: 'ml-engineer',
    name: 'ML Engineer',
    icon: 'psychology',
    accent: 'primary',
    previewSkills: ['Python', 'NumPy & Pandas', 'Scikit-learn', 'Linear Algebra', 'FastAPI'],
    skills: [
      {
        id: 'ml-python',
        name: 'Python',
        gapTitle: 'Python for Machine Learning',
        description: 'Clean OOP structure, list comprehensions, and virtual environments',
        gapReason: 'Primary programming language across ML experimentation and production pipelines.',
        category: 'Foundation',
        categoryTone: 'primary',
        importance: 'High',
        defaultChecked: true,
        jdKeywords: ['python'],
        jdLabel: 'Python',
        roadmapSummary:
          'Write modular Python scripts, manage venv/pip environments, and structure reusable training modules.',
        resources: [
          {
            type: 'Official Docs',
            title: 'Python 3 Official Tutorial',
            url: 'https://docs.python.org/3/tutorial/',
          },
          {
            type: 'Free Course',
            title: 'Kaggle Python Micro-Course',
            url: 'https://www.kaggle.com/learn/python',
          },
        ],
      },
      {
        id: 'ml-numpy-pandas',
        name: 'NumPy & Pandas',
        gapTitle: 'NumPy Vectorization & Pandas',
        description: 'Matrix operations, broadcasting, feature tables, and data wrangling',
        gapReason: 'Foundational libraries for preparing training features cleanly and fast.',
        category: 'Foundation',
        categoryTone: 'primary',
        importance: 'High',
        defaultChecked: true,
        jdKeywords: ['numpy', 'pandas'],
        jdLabel: 'NumPy & Pandas',
        roadmapSummary:
          'Practice vectorized NumPy array math, broadcasting, and Pandas feature transformations.',
        resources: [
          {
            type: 'Official Docs',
            title: 'NumPy Quickstart Guide',
            url: 'https://numpy.org/doc/stable/user/quickstart.html',
          },
          {
            type: 'YouTube',
            title: 'Python NumPy Full Tutorial (freeCodeCamp)',
            url: 'https://www.youtube.com/watch?v=QUT1VHiLmmI',
          },
        ],
      },
      {
        id: 'ml-linear-algebra',
        name: 'Linear Algebra',
        gapTitle: 'Linear Algebra & Probability',
        description: 'Vectors, dot products, gradients, distributions, and Bayes rule',
        gapReason: 'Core intuition behind regression, regularization, embeddings, and neural nets.',
        category: 'Math',
        categoryTone: 'secondary',
        importance: 'Medium',
        defaultChecked: true,
        jdKeywords: ['linear algebra', 'probability', 'mathematics', 'calculus'],
        jdLabel: 'Linear Algebra',
        roadmapSummary:
          'Build geometric intuition for vectors, matrix multiplication, eigenvalues, and gradient descent.',
        resources: [
          {
            type: 'YouTube',
            title: '3Blue1Brown: Essence of Linear Algebra',
            url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab',
          },
          {
            type: 'Free Course',
            title: 'Khan Academy Linear Algebra',
            url: 'https://www.khanacademy.org/math/linear-algebra',
          },
        ],
      },
      {
        id: 'ml-preprocessing',
        name: 'Data Preprocessing',
        gapTitle: 'Feature Engineering & Pipelines',
        description: 'Train/test splits, scaling, encoding categoricals, and avoiding leakage',
        gapReason: 'Interviewers closely test whether you prevent data leakage in preprocessing.',
        category: 'Core',
        categoryTone: 'primary',
        importance: 'High',
        defaultChecked: true,
        jdKeywords: ['feature engineering', 'preprocessing', 'data pipeline'],
        jdLabel: 'Data Preprocessing',
        roadmapSummary:
          'Use ColumnTransformer, OneHotEncoder, StandardScaler, and Pipelines cleanly without test leakage.',
        resources: [
          {
            type: 'Official Docs',
            title: 'Scikit-learn Preprocessing Data Guide',
            url: 'https://scikit-learn.org/stable/modules/preprocessing.html',
          },
          {
            type: 'Free Course',
            title: 'Kaggle Feature Engineering Course',
            url: 'https://www.kaggle.com/learn/feature-engineering',
          },
        ],
      },
      {
        id: 'ml-sklearn',
        name: 'Scikit-learn',
        gapTitle: 'Scikit-learn Modeling & Tuning',
        description: 'Regression, classification, Random Forests, pipelines, and GridSearchCV',
        gapReason: 'Standard toolkit for fresher ML coding rounds and tabular modeling tasks.',
        category: 'Core',
        categoryTone: 'secondary',
        importance: 'High',
        defaultChecked: false,
        jdKeywords: ['scikit-learn', 'sklearn', 'machine learning', 'classification'],
        jdLabel: 'Scikit-learn',
        roadmapSummary:
          'Build end-to-end Scikit-learn Pipelines with Linear Regression, Logistic Regression, and Random Forests.',
        resources: [
          {
            type: 'YouTube',
            title: 'StatQuest Machine Learning Playlist',
            url: 'https://www.youtube.com/playlist?list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF',
          },
          {
            type: 'Official Docs',
            title: 'Scikit-learn User Guide',
            url: 'https://scikit-learn.org/stable/user_guide.html',
          },
          {
            type: 'Free Course',
            title: 'Kaggle Intro to Machine Learning',
            url: 'https://www.kaggle.com/learn/intro-to-machine-learning',
          },
        ],
      },
      {
        id: 'ml-evaluation',
        name: 'Model Evaluation',
        gapTitle: 'Evaluation Metrics & Cross-Validation',
        description: 'Precision/Recall, ROC-AUC, F1, RMSE, and overfitting diagnosis',
        gapReason: 'Knowing which metric fits imbalanced problems separates strong ML freshers.',
        category: 'Core',
        categoryTone: 'secondary',
        importance: 'High',
        defaultChecked: false,
        jdKeywords: ['cross-validation', 'roc-auc', 'f1', 'evaluation', 'metrics'],
        jdLabel: 'Model Evaluation',
        roadmapSummary:
          'Master k-fold cross-validation, confusion matrices, ROC curves, and bias-variance tradeoffs.',
        resources: [
          {
            type: 'Official Docs',
            title: 'Scikit-learn Model Evaluation Docs',
            url: 'https://scikit-learn.org/stable/modules/model_evaluation.html',
          },
          {
            type: 'Free Course',
            title: 'Google Machine Learning Crash Course',
            url: 'https://developers.google.com/machine-learning/crash-course',
          },
        ],
      },
      {
        id: 'ml-fastapi',
        name: 'FastAPI',
        gapTitle: 'Model Serving with FastAPI',
        description: 'Serving trained models via typed JSON endpoints and Pydantic schemas',
        gapReason: 'Proves you can ship an ML model beyond a Jupyter notebook into production.',
        category: 'Deployment',
        categoryTone: 'secondary',
        importance: 'Medium',
        defaultChecked: false,
        jdKeywords: ['fastapi', 'rest api', 'model serving', 'deployment'],
        jdLabel: 'FastAPI',
        roadmapSummary:
          'Serialize pipelines with joblib, validate inputs with Pydantic, and expose /predict JSON endpoints.',
        resources: [
          {
            type: 'Official Docs',
            title: 'FastAPI Official Tutorial',
            url: 'https://fastapi.tiangolo.com/tutorial/',
          },
          {
            type: 'YouTube',
            title: 'FastAPI Full Course for Python',
            url: 'https://www.youtube.com/watch?v=0sOvCWFmrtA',
          },
        ],
      },
      {
        id: 'ml-docker',
        name: 'Docker & Reproducibility',
        gapTitle: 'Containerizing Models with Docker',
        description: 'Dockerfiles, requirements.txt pinning, and reproducible training runs',
        gapReason: 'Packaging your FastAPI inference service in Docker is a standout fresher bonus.',
        category: 'MLOps',
        categoryTone: 'primary',
        importance: 'Low',
        defaultChecked: false,
        jdKeywords: ['docker', 'container', 'reproducibility'],
        jdLabel: 'Docker',
        roadmapSummary:
          'Write slim Python Dockerfiles, pin dependencies cleanly, and run reproducible inference containers locally.',
        resources: [
          {
            type: 'Official Docs',
            title: 'Docker Python Getting Started',
            url: 'https://docs.docker.com/language/python/',
          },
          {
            type: 'Free Course',
            title: 'Made With ML Engineering Guide',
            url: 'https://madewithml.com/',
          },
        ],
      },
    ],
    capstoneResources: [
      {
        type: 'Free Course',
        title: 'Made With ML: End-to-End ML Systems',
        url: 'https://madewithml.com/',
      },
      {
        type: 'Official Docs',
        title: 'Hugging Face Spaces Free Hosting',
        url: 'https://huggingface.co/docs/hub/spaces-overview',
      },
    ],
    projects: [
      {
        id: 'ml-proj-1',
        title: 'Loan Default Risk Predictor',
        icon: 'account_balance',
        iconTone: 'primary',
        coversSkillIds: ['ml-sklearn', 'ml-evaluation', 'ml-preprocessing', 'ml-numpy-pandas'],
        skills: [
          { label: 'Scikit-learn', skillId: 'ml-sklearn' },
          { label: 'Model Evaluation', skillId: 'ml-evaluation' },
          { label: 'NumPy & Pandas', skillId: 'ml-numpy-pandas' },
        ],
        whatYouBuild:
          'A leakage-free credit default classifier with stratified cross-validation and feature importance explanations.',
        whatYouLearn:
          'Building Scikit-learn Pipelines, handling class imbalance with Precision-Recall/ROC-AUC, and avoiding leakage.',
        milestone: 'Core ML Build',
        hours: '~8 hrs',
        folderHint: 'credit-risk-ml/{train.py, evaluate.py, pipeline.joblib}',
        starterSteps: [
          'Combine ColumnTransformer and StandardScaler inside a single Scikit-learn Pipeline.',
          'Compare Logistic Regression, Random Forest, and Gradient Boosting using stratified k-fold.',
          'Plot Precision-Recall curves and tune the probability threshold for business cost.',
        ],
      },
      {
        id: 'ml-proj-2',
        title: 'Real-Time Resume Match API',
        icon: 'api',
        iconTone: 'secondary',
        coversSkillIds: ['ml-fastapi', 'ml-sklearn', 'ml-python'],
        skills: [
          { label: 'FastAPI', skillId: 'ml-fastapi' },
          { label: 'Scikit-learn', skillId: 'ml-sklearn' },
          { label: 'Python', skillId: 'ml-python' },
        ],
        whatYouBuild:
          'A live FastAPI service scoring resume-to-JD similarity with TF-IDF vectors and automatic Swagger docs.',
        whatYouLearn:
          'NLP vectorization, Pydantic request/response schemas, serving saved models, and API smoke testing.',
        milestone: 'Deployment Build',
        hours: '~10 hrs',
        folderHint: 'resume-match-api/{main.py, model.py, schemas.py, tests/}',
        starterSteps: [
          'Vectorize skill keywords and job descriptions with Scikit-learn TF-IDF.',
          'Expose POST /score returning match percentage and missing keywords.',
          'Add pytest endpoint tests with FastAPI TestClient.',
        ],
      },
      {
        id: 'ml-proj-3',
        title: 'House Price Estimator Service',
        icon: 'home_work',
        iconTone: 'primary',
        coversSkillIds: ['ml-fastapi', 'ml-docker', 'ml-evaluation', 'ml-numpy-pandas'],
        skills: [
          { label: 'FastAPI', skillId: 'ml-fastapi' },
          { label: 'Docker', skillId: 'ml-docker' },
          { label: 'Model Evaluation', skillId: 'ml-evaluation' },
        ],
        whatYouBuild:
          'A containerized regression service predicting housing prices via REST with reproducible training scripts.',
        whatYouLearn:
          'Regression RMSE tuning, joblib artifact serialization, and packaging FastAPI models with Docker.',
        milestone: 'Capstone Bonus',
        hours: '~9 hrs',
        folderHint: 'house-price-service/{train.py, app.py, Dockerfile}',
        starterSteps: [
          'Engineer location and age features and benchmark RMSE on holdout data.',
          'Serve predictions via FastAPI with health-check and model-version routes.',
          'Containerize with a slim Python Docker image and document curl examples.',
        ],
      },
    ],
    sampleJd: `Hiring Entry-Level Machine Learning Engineer (0-1 years) to build and deploy predictive models.

Requirements:
- Strong Python skills with NumPy and Pandas for data preprocessing
- Hands-on experience training and evaluating models in Scikit-learn
- Solid foundation in Linear Algebra, cross-validation, and evaluation metrics
- Experience exposing ML models via FastAPI REST APIs
- Familiarity with Docker and GitHub is a strong plus`,
  },

  // =========================================================================
  // 4. FRONTEND DEVELOPER (8 skills)
  // =========================================================================
  {
    id: 'frontend-developer',
    name: 'Frontend Developer',
    icon: 'code',
    accent: 'secondary',
    previewSkills: ['HTML & CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Git & GitHub'],
    skills: [
      {
        id: 'fe-html-css',
        name: 'HTML & CSS',
        gapTitle: 'Semantic HTML & Modern CSS',
        description: 'Flexbox, CSS Grid, accessibility semantics, and clean layout structure',
        gapReason: 'Foundation of every UI implementation round and responsive layout test.',
        category: 'Foundation',
        categoryTone: 'primary',
        importance: 'High',
        defaultChecked: true,
        jdKeywords: ['html', 'css', 'flexbox', 'grid'],
        jdLabel: 'HTML & CSS',
        roadmapSummary:
          'Build accessible landmarks, Flexbox bars, CSS Grid layouts, and clean semantic forms.',
        resources: [
          {
            type: 'Official Docs',
            title: 'MDN Learn Web Development: HTML & CSS',
            url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
          },
          {
            type: 'Free Course',
            title: 'freeCodeCamp Responsive Web Design',
            url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/',
          },
        ],
      },
      {
        id: 'fe-javascript',
        name: 'JavaScript',
        gapTitle: 'Modern JavaScript (ES6+)',
        description: 'Promises, async/await, array methods, closures, and DOM events',
        gapReason: 'Heavily tested in fresher frontend machine-coding and JS fundamentals rounds.',
        category: 'Core',
        categoryTone: 'primary',
        importance: 'High',
        defaultChecked: true,
        jdKeywords: ['javascript', 'es6'],
        jdLabel: 'JavaScript',
        roadmapSummary:
          'Master closures, event delegation, map/filter/reduce, destructuring, Promises, and async/await.',
        resources: [
          {
            type: 'Free Course',
            title: 'The Modern JavaScript Tutorial (javascript.info)',
            url: 'https://javascript.info/',
          },
          {
            type: 'Official Docs',
            title: 'MDN JavaScript Guide',
            url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
          },
        ],
      },
      {
        id: 'fe-git',
        name: 'Git & GitHub',
        gapTitle: 'Git & GitHub Collaboration',
        description: 'Branching, pull requests, resolving merge conflicts, and deploys',
        gapReason: 'Required across every engineering team and portfolio submission.',
        category: 'Workflow',
        categoryTone: 'primary',
        importance: 'Medium',
        defaultChecked: true,
        jdKeywords: ['git', 'github'],
        jdLabel: 'Git & GitHub',
        roadmapSummary:
          'Practice feature branches, PR reviews, clean commit history, and static site deployments.',
        resources: [
          {
            type: 'YouTube',
            title: 'Git and GitHub for Beginners (freeCodeCamp)',
            url: 'https://www.youtube.com/watch?v=RGOj5yH7evk',
          },
          {
            type: 'Free Course',
            title: 'Learn Git Branching Interactive',
            url: 'https://learngitbranching.js.org/',
          },
        ],
      },
      {
        id: 'fe-responsive',
        name: 'Responsive Design',
        gapTitle: 'Mobile-First Responsive Layouts',
        description: 'Breakpoints, fluid typography, accessible focus states, and touch targets',
        gapReason: 'Interviewers inspect how your portfolio apps adapt on mobile viewports.',
        category: 'UI Craft',
        categoryTone: 'secondary',
        importance: 'Medium',
        defaultChecked: true,
        jdKeywords: ['responsive', 'mobile-first', 'accessibility', 'a11y'],
        jdLabel: 'Responsive Design',
        roadmapSummary:
          'Design mobile-first breakpoints, keyboard-accessible menus, and high-contrast focus states.',
        resources: [
          {
            type: 'Free Course',
            title: 'web.dev Learn Responsive Design',
            url: 'https://web.dev/learn/design',
          },
          {
            type: 'Official Docs',
            title: 'MDN Responsive Design Guide',
            url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design',
          },
        ],
      },
      {
        id: 'fe-react',
        name: 'React',
        gapTitle: 'React Components & Hooks',
        description: 'useState, useEffect, lifting state, conditional rendering, and routing',
        gapReason: 'Most in-demand frontend library for entry-level product engineering roles.',
        category: 'Framework',
        categoryTone: 'secondary',
        importance: 'High',
        defaultChecked: false,
        jdKeywords: ['react', 'reactjs', 'hooks', 'jsx'],
        jdLabel: 'React',
        roadmapSummary:
          'Master component composition, props, useState, useEffect, and derived state without unnecessary renders.',
        resources: [
          {
            type: 'Official Docs',
            title: 'React.dev Learn Interactive Guide',
            url: 'https://react.dev/learn',
          },
          {
            type: 'YouTube',
            title: 'freeCodeCamp React Full Course',
            url: 'https://www.youtube.com/watch?v=bMknfKXIFA8',
          },
          {
            type: 'Free Course',
            title: 'Scrimba Learn React Free',
            url: 'https://scrimba.com/learn-react-c0e',
          },
        ],
      },
      {
        id: 'fe-tailwind',
        name: 'Tailwind CSS',
        gapTitle: 'Tailwind CSS Design Systems',
        description: 'Utility-first styling, dark mode tokens, responsive grids, and states',
        gapReason: 'Speeds up machine-coding rounds and modern startup UI development.',
        category: 'Styling',
        categoryTone: 'secondary',
        importance: 'Medium',
        defaultChecked: false,
        jdKeywords: ['tailwind', 'tailwindcss'],
        jdLabel: 'Tailwind CSS',
        roadmapSummary:
          'Build responsive grids, accessible forms, focus rings, and reusable card primitives with Tailwind.',
        resources: [
          {
            type: 'Official Docs',
            title: 'Tailwind CSS Documentation',
            url: 'https://tailwindcss.com/docs',
          },
          {
            type: 'YouTube',
            title: 'Tailwind CSS Full Crash Course',
            url: 'https://www.youtube.com/watch?v=UBOj6rqRUME',
          },
        ],
      },
      {
        id: 'fe-apis',
        name: 'REST APIs & Fetch',
        gapTitle: 'Async Data Fetching & State Handling',
        description: 'fetch API, loading/error states, pagination, and debounced search',
        gapReason: 'Almost every React interview asks you to integrate a live REST endpoint.',
        category: 'Integration',
        categoryTone: 'secondary',
        importance: 'High',
        defaultChecked: false,
        jdKeywords: ['rest api', 'rest apis', 'fetch', 'axios', 'json'],
        jdLabel: 'REST APIs',
        roadmapSummary:
          'Connect React components to public APIs with debounced search, loading skeletons, and resilient error UX.',
        resources: [
          {
            type: 'Official Docs',
            title: 'MDN Fetch API Guide',
            url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',
          },
          {
            type: 'Free Course',
            title: 'JavaScript.info Async & Network',
            url: 'https://javascript.info/async',
          },
        ],
      },
      {
        id: 'fe-typescript',
        name: 'TypeScript',
        gapTitle: 'TypeScript Basics for React',
        description: 'Typing component props, unions, interfaces, and API responses',
        gapReason: 'Typing props and API responses is a huge differentiator in fresher React interviews.',
        category: 'Type Safety',
        categoryTone: 'primary',
        importance: 'Low',
        defaultChecked: false,
        jdKeywords: ['typescript'],
        jdLabel: 'TypeScript',
        roadmapSummary:
          'Add strict TypeScript types for props, state hooks, events, and JSON payloads in React apps.',
        resources: [
          {
            type: 'Official Docs',
            title: 'TypeScript Handbook',
            url: 'https://www.typescriptlang.org/docs/handbook/intro.html',
          },
          {
            type: 'Free Course',
            title: 'Total TypeScript Beginners Tutorial',
            url: 'https://www.totaltypescript.com/tutorials/beginners-typescript',
          },
        ],
      },
    ],
    capstoneResources: [
      {
        type: 'Official Docs',
        title: 'Vercel Free Frontend Deployment Guide',
        url: 'https://vercel.com/docs/deployments/overview',
      },
      {
        type: 'Free Course',
        title: 'web.dev Learn Accessibility',
        url: 'https://web.dev/learn/accessibility',
      },
    ],
    projects: [
      {
        id: 'fe-proj-1',
        title: 'Job Application Tracker Board',
        icon: 'view_kanban',
        iconTone: 'secondary',
        coversSkillIds: ['fe-react', 'fe-tailwind', 'fe-javascript', 'fe-responsive'],
        skills: [
          { label: 'React', skillId: 'fe-react' },
          { label: 'Tailwind CSS', skillId: 'fe-tailwind' },
          { label: 'JavaScript', skillId: 'fe-javascript' },
        ],
        whatYouBuild:
          'A responsive tracker with Applied, Interview, and Offer stages, instant filters, and localStorage persistence.',
        whatYouLearn:
          'Managing CRUD state in React, composing reusable Tailwind components, and crafting keyboard-friendly UI.',
        milestone: 'Core React Build',
        hours: '~7 hrs',
        folderHint: 'job-tracker/{src/components/, src/hooks/useLocalStorage.ts}',
        starterSteps: [
          'Create reusable Column and ApplicationCard components with clean keyboard support.',
          'Add instant search, role filter tabs, and status transition buttons.',
          'Persist entries to localStorage and provide sample pre-loaded applications.',
        ],
      },
      {
        id: 'fe-proj-2',
        title: 'GitHub Repository Explorer',
        icon: 'travel_explore',
        iconTone: 'primary',
        coversSkillIds: ['fe-apis', 'fe-react', 'fe-tailwind'],
        skills: [
          { label: 'REST APIs', skillId: 'fe-apis' },
          { label: 'React', skillId: 'fe-react' },
          { label: 'Tailwind CSS', skillId: 'fe-tailwind' },
        ],
        whatYouBuild:
          'A live GitHub profile and repo search tool with debounced input, language filters, and bookmarks.',
        whatYouLearn:
          'Debouncing Fetch requests, handling rate-limit/error states gracefully, and rendering clean skeletons.',
        milestone: 'API Integration Build',
        hours: '~8 hrs',
        folderHint: 'github-explorer/{src/api/github.ts, src/components/RepoGrid.tsx}',
        starterSteps: [
          'Debounce search queries by 350ms to avoid hitting GitHub rate limits.',
          'Render clear loading skeletons, empty-search states, and API error banners.',
          'Support sorting by stars or recent updates with accessible controls.',
        ],
      },
      {
        id: 'fe-proj-3',
        title: 'Interactive Code Speed Trainer',
        icon: 'keyboard',
        iconTone: 'secondary',
        coversSkillIds: ['fe-typescript', 'fe-react', 'fe-responsive'],
        skills: [
          { label: 'TypeScript', skillId: 'fe-typescript' },
          { label: 'React', skillId: 'fe-react' },
          { label: 'Responsive Design', skillId: 'fe-responsive' },
        ],
        whatYouBuild:
          'A typing practice app for real JS and Python snippets measuring live WPM, accuracy, and streaks.',
        whatYouLearn:
          'Strictly typing React hooks and keyboard events in TypeScript while maintaining snappy UI updates.',
        milestone: 'Capstone Bonus',
        hours: '~6 hrs',
        folderHint: 'code-sprint/{src/data/snippets.ts, src/components/Typer.tsx}',
        starterSteps: [
          'Highlight typed characters accurately with real-time error detection.',
          'Compute live WPM and accuracy with tabular numerals.',
          'Store best scores per language snippet in localStorage.',
        ],
      },
    ],
    sampleJd: `We are hiring a Junior Frontend Developer (0-1 years) to build fast, accessible web interfaces.

Requirements:
- Strong proficiency in HTML, CSS, Responsive Design, and modern JavaScript (ES6+)
- Practical experience building components and hooks in React
- Styling experience with Tailwind CSS
- Experience integrating REST APIs using Fetch and managing loading/error states
- Familiarity with Git, GitHub, and TypeScript is a plus`,
  },

  // =========================================================================
  // 5. JAVA DEVELOPER (8 skills)
  // =========================================================================
  {
    id: 'java-developer',
    name: 'Java Developer',
    icon: 'deployed_code',
    accent: 'primary',
    previewSkills: ['Core Java & OOP', 'Spring Boot', 'SQL', 'REST APIs', 'Git & Maven'],
    skills: [
      {
        id: 'java-core',
        name: 'Core Java & OOP',
        gapTitle: 'Core Java & OOP Design',
        description: 'Classes, interfaces, polymorphism, exceptions, and JVM basics',
        gapReason: 'Heavily tested across service-based and product-based fresher Java interviews.',
        category: 'Foundation',
        categoryTone: 'primary',
        importance: 'High',
        defaultChecked: true,
        jdKeywords: ['core java', 'java', 'oop', 'object-oriented'],
        jdLabel: 'Core Java & OOP',
        roadmapSummary:
          'Review OOP principles, interfaces vs abstract classes, exception handling, and JVM memory basics.',
        resources: [
          {
            type: 'Official Docs',
            title: 'Dev.java Official Java Tutorials',
            url: 'https://dev.java/learn/',
          },
          {
            type: 'Free Course',
            title: 'University of Helsinki Java MOOC',
            url: 'https://java-programming.mooc.fi/',
          },
        ],
      },
      {
        id: 'java-collections',
        name: 'Collections & Streams',
        gapTitle: 'Java Collections & Stream API',
        description: 'List, Map, Set internals, Comparator, lambdas, and Stream pipelines',
        gapReason: 'HashMap internals and Stream transformations are top Java interview favorites.',
        category: 'Core',
        categoryTone: 'primary',
        importance: 'High',
        defaultChecked: true,
        jdKeywords: ['collections', 'streams', 'lambda', 'hashmap'],
        jdLabel: 'Collections & Streams',
        roadmapSummary:
          'Master ArrayList vs LinkedList, HashMap hashing, equals/hashCode, and Java Stream pipelines.',
        resources: [
          {
            type: 'Official Docs',
            title: 'Dev.java Collections & Stream API',
            url: 'https://dev.java/learn/api/streams/',
          },
          {
            type: 'YouTube',
            title: 'Java Streams Tutorial (Amigoscode)',
            url: 'https://www.youtube.com/watch?v=Q93JsQ8HaLg',
          },
        ],
      },
      {
        id: 'java-sql',
        name: 'SQL',
        gapTitle: 'SQL & Spring Data JPA Databases',
        description: 'Joins, indexes, normalization, and connecting PostgreSQL or MySQL',
        gapReason: 'Every enterprise Java backend relies on clean relational schema design.',
        category: 'Database',
        categoryTone: 'secondary',
        importance: 'High',
        defaultChecked: true,
        jdKeywords: ['sql', 'mysql', 'postgresql', 'jdbc', 'jpa', 'hibernate'],
        jdLabel: 'SQL',
        roadmapSummary:
          'Map JPA entities, define relationships, write SQL/JPQL queries, and connect PostgreSQL cleanly.',
        resources: [
          {
            type: 'Official Docs',
            title: 'Accessing Data with JPA Guide (Spring)',
            url: 'https://spring.io/guides/gs/accessing-data-jpa',
          },
          {
            type: 'Free Course',
            title: 'SQLBolt Interactive SQL Lessons',
            url: 'https://sqlbolt.com/',
          },
        ],
      },
      {
        id: 'java-git-maven',
        name: 'Git & Maven',
        gapTitle: 'Git & Maven Build Management',
        description: 'pom.xml dependencies, build lifecycles, branches, and GitHub workflows',
        gapReason: 'Standard tooling used in almost every Spring Boot codebase.',
        category: 'Workflow',
        categoryTone: 'primary',
        importance: 'Medium',
        defaultChecked: true,
        jdKeywords: ['git', 'github', 'maven', 'gradle'],
        jdLabel: 'Git & Maven',
        roadmapSummary:
          'Understand Maven lifecycles, managing dependencies in pom.xml, and collaborating with Git branches.',
        resources: [
          {
            type: 'Official Docs',
            title: 'Apache Maven in 5 Minutes',
            url: 'https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html',
          },
          {
            type: 'Official Docs',
            title: 'GitHub Quickstart Docs',
            url: 'https://docs.github.com/en/get-started',
          },
        ],
      },
      {
        id: 'java-rest',
        name: 'REST APIs',
        gapTitle: 'RESTful Web Services & HTTP',
        description: 'Controller routes, DTOs, status codes, validation, and Postman testing',
        gapReason: 'Core day-to-day responsibility of a junior Java backend engineer.',
        category: 'Backend',
        categoryTone: 'secondary',
        importance: 'High',
        defaultChecked: false,
        jdKeywords: ['rest api', 'rest apis', 'restful', 'http', 'postman'],
        jdLabel: 'REST APIs',
        roadmapSummary:
          'Design clean DTOs, handle exceptions globally with @RestControllerAdvice, and test routes in Postman.',
        resources: [
          {
            type: 'Official Docs',
            title: 'Building a RESTful Web Service (Spring)',
            url: 'https://spring.io/guides/gs/rest-service',
          },
          {
            type: 'YouTube',
            title: 'Spring Boot REST API Tutorial',
            url: 'https://www.youtube.com/watch?v=vtPkZShrvXQ',
          },
        ],
      },
      {
        id: 'java-spring',
        name: 'Spring Boot',
        gapTitle: 'Spring Boot & Dependency Injection',
        description: 'Dependency injection, @RestController, Services, and Repositories',
        gapReason: 'The #1 framework listed on Indian and global fresher Java job postings.',
        category: 'Framework',
        categoryTone: 'secondary',
        importance: 'High',
        defaultChecked: false,
        jdKeywords: ['spring boot', 'springboot', 'spring'],
        jdLabel: 'Spring Boot',
        roadmapSummary:
          'Bootstrap projects with Spring Initializr, understand IoC/DI, and wire Controller-Service-Repository layers.',
        resources: [
          {
            type: 'Official Docs',
            title: 'Spring Boot Quickstart Guide',
            url: 'https://spring.io/quickstart',
          },
          {
            type: 'YouTube',
            title: 'Amigoscode Spring Boot Full Course',
            url: 'https://www.youtube.com/watch?v=9SGDpanrc8U',
          },
          {
            type: 'Free Course',
            title: 'Spring Academy Free Courses',
            url: 'https://spring.academy/courses',
          },
        ],
      },
      {
        id: 'java-junit',
        name: 'Unit Testing (JUnit)',
        gapTitle: 'JUnit 5 & Mockito Testing',
        description: 'Writing service unit tests, assertions, and mocking repositories',
        gapReason: 'Shows interviewers you write reliable, maintainable backend code.',
        category: 'Quality',
        categoryTone: 'secondary',
        importance: 'Medium',
        defaultChecked: false,
        jdKeywords: ['junit', 'mockito', 'unit testing', 'unit test'],
        jdLabel: 'JUnit',
        roadmapSummary:
          'Write fast JUnit 5 service tests with Mockito mocks and MockMvc controller assertions.',
        resources: [
          {
            type: 'Official Docs',
            title: 'JUnit 5 User Guide',
            url: 'https://junit.org/junit5/docs/current/user-guide/',
          },
          {
            type: 'Official Docs',
            title: 'Testing the Web Layer in Spring',
            url: 'https://spring.io/guides/gs/testing-web',
          },
        ],
      },
      {
        id: 'java-security',
        name: 'Spring Security & JWT',
        gapTitle: 'Spring Security & JWT Basics',
        description: 'Password hashing, stateless JWT tokens, and protected API routes',
        gapReason: 'Understanding stateless JWT login flows makes your Spring Boot portfolio shine.',
        category: 'Security',
        categoryTone: 'primary',
        importance: 'Low',
        defaultChecked: false,
        jdKeywords: ['jwt', 'spring security', 'authentication'],
        jdLabel: 'Spring Security',
        roadmapSummary:
          'Secure REST endpoints with BCrypt password hashing, role-based access rules, and JWT bearer tokens.',
        resources: [
          {
            type: 'Official Docs',
            title: 'Spring Security Official Reference',
            url: 'https://docs.spring.io/spring-security/reference/index.html',
          },
          {
            type: 'YouTube',
            title: 'Spring Security & JWT Tutorial (Amigoscode)',
            url: 'https://www.youtube.com/watch?v=b9O9NI-fw3o',
          },
        ],
      },
    ],
    capstoneResources: [
      {
        type: 'Official Docs',
        title: 'Spring Initializr Project Generator',
        url: 'https://start.spring.io/',
      },
      {
        type: 'Official Docs',
        title: 'Spring Boot Production Packaging Guide',
        url: 'https://docs.spring.io/spring-boot/how-to/deployment/index.html',
      },
    ],
    projects: [
      {
        id: 'java-proj-1',
        title: 'Library Book Lending REST API',
        icon: 'menu_book',
        iconTone: 'primary',
        coversSkillIds: ['java-spring', 'java-rest', 'java-sql'],
        skills: [
          { label: 'Spring Boot', skillId: 'java-spring' },
          { label: 'REST APIs', skillId: 'java-rest' },
          { label: 'SQL', skillId: 'java-sql' },
        ],
        whatYouBuild:
          'A layered Spring Boot API managing books, members, borrow/return history, and overdue fines in PostgreSQL.',
        whatYouLearn:
          'Controller-Service-Repository architecture, JPA entity relationships, DTO validation, and global error handling.',
        milestone: 'Core Spring Build',
        hours: '~9 hrs',
        folderHint: 'library-api/src/main/java/com/skillpath/{controller,service,repository}',
        starterSteps: [
          'Define Book, Member, and Loan JPA entities with clean validation annotations.',
          'Expose REST endpoints for checkout, return, and availability search.',
          'Add @RestControllerAdvice to return structured 400 and 404 JSON errors.',
        ],
      },
      {
        id: 'java-proj-2',
        title: 'Task & Sprint Manager Backend',
        icon: 'checklist',
        iconTone: 'secondary',
        coversSkillIds: ['java-spring', 'java-junit', 'java-security', 'java-git-maven'],
        skills: [
          { label: 'Spring Boot', skillId: 'java-spring' },
          { label: 'JUnit', skillId: 'java-junit' },
          { label: 'Spring Security', skillId: 'java-security' },
        ],
        whatYouBuild:
          'A protected task management REST backend with pagination, priority filtering, and JUnit + Mockito test suites.',
        whatYouLearn:
          'Mocking repositories in JUnit 5, securing routes with JWT basics, and clean Maven dependency management.',
        milestone: 'Production Backend Build',
        hours: '~10 hrs',
        folderHint: 'sprint-manager/{src/main/java, src/test/java, pom.xml}',
        starterSteps: [
          'Implement paginated GET /tasks filtering by status and assignee.',
          'Write Mockito unit tests covering status transition business rules.',
          'Document setup steps and curl examples clearly in README.md.',
        ],
      },
      {
        id: 'java-proj-3',
        title: 'URL Shortener Service',
        icon: 'link',
        iconTone: 'primary',
        coversSkillIds: ['java-core', 'java-rest', 'java-sql', 'java-collections'],
        skills: [
          { label: 'Core Java & OOP', skillId: 'java-core' },
          { label: 'REST APIs', skillId: 'java-rest' },
          { label: 'SQL', skillId: 'java-sql' },
        ],
        whatYouBuild:
          'A compact Base62 URL shortener with HTTP 302 redirects and real-time click analytics per short link.',
        whatYouLearn:
          'Clean OOP service decomposition, transactional SQL updates, and fast redirect endpoint design.',
        milestone: 'Capstone Bonus',
        hours: '~7 hrs',
        folderHint: 'url-shortener/{ShortCodeGenerator.java, RedirectController.java}',
        starterSteps: [
          'Create a deterministic Base62 encoder and validate incoming URLs.',
          'Persist mappings and increment click counters transactionally.',
          'Verify collision safety and invalid URL rejection with JUnit tests.',
        ],
      },
    ],
    sampleJd: `We are seeking a Junior Java Developer (0-1 years) to build scalable backend microservices.

Requirements:
- Strong knowledge of Core Java, OOP principles, Collections, and Streams
- Experience building REST APIs using Spring Boot
- Comfortable writing SQL queries and working with MySQL or PostgreSQL
- Experience using Git and Maven for builds and version control
- Exposure to JUnit unit testing and Spring Security is a plus`,
  },
];

/** Extra industry skills matched by the Job Description Analyzer alongside all 5 role skill lists. */
export const EXTRA_JD_SKILLS: GlobalSkillCatalogEntry[] = [
  { id: 'extra-docker', label: 'Docker', keywords: ['docker', 'container'] },
  { id: 'extra-django', label: 'Django', keywords: ['django'] },
  { id: 'extra-aws', label: 'AWS', keywords: ['aws', 'amazon web services'] },
  { id: 'extra-kubernetes', label: 'Kubernetes', keywords: ['kubernetes', 'k8s'] },
  { id: 'extra-mongodb', label: 'MongoDB', keywords: ['mongodb', 'nosql'] },
  { id: 'extra-redis', label: 'Redis', keywords: ['redis'] },
  { id: 'extra-graphql', label: 'GraphQL', keywords: ['graphql'] },
  { id: 'extra-linux', label: 'Linux', keywords: ['linux', 'bash'] },
  { id: 'extra-cicd', label: 'CI/CD', keywords: ['ci/cd', 'github actions', 'jenkins'] },
];

export function getTrackById(trackId: string): CareerTrack {
  return CAREER_TRACKS.find((t) => t.id === trackId) ?? CAREER_TRACKS[0];
}

export function getDefaultCheckedSkillsMap(): Record<string, string[]> {
  const map: Record<string, string[]> = {};
  for (const track of CAREER_TRACKS) {
    map[track.id] = track.skills.filter((s) => s.defaultChecked).map((s) => s.id);
  }
  return map;
}
