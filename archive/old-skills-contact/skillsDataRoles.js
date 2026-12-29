export const skillGroups = [
	{
		title: 'Analytics & BI',
		skills: [
			'SQL',
			'Python',
			'Excel',
			'Tableau',
			'Tableau Stories',
			'KPI Reporting',
			'Dashboard Design',
			'Stakeholder Reporting',
		],
	},
	{
		title: 'Data Engineering & Quality',
		skills: [
			'Pandas',
			'NumPy',
			'Data Cleaning',
			'Data Validation',
			'Source-to-Report QA',
			'ETL Workflows',
			'dbt Core',
			'BigQuery',
			'DuckDB',
		],
	},
	{
		title: 'Machine Learning',
		skills: [
			'Scikit-learn',
			'XGBoost',
			'CatBoost',
			'Regression',
			'Classification',
			'Feature Engineering',
			'Model Evaluation',
			'Computer Vision',
			'Error Analysis',
		],
	},
	{
		title: 'Experimentation & Causal Inference',
		skills: [
			'Causal Inference',
			'A/B Testing',
			'Hypothesis Testing',
			'Propensity Score Matching',
			'Difference-in-Differences',
			'OEC & Guardrail Metrics',
		],
	},
	{
		title: 'Applied AI & LLMs',
		skills: [
			'Hugging Face',
			'PyTorch',
			'LoRA',
			'QLoRA',
			'RAG',
			'FAISS',
			'LLM-as-Judge',
			'Prompt Engineering',
			'Model Context Protocol (MCP)',
			'On-Device AI (ExecuTorch, Whisper)',
		],
	},
	{
		title: 'MLOps & Deployment',
		skills: [
			'MLflow',
			'DVC',
			'FastAPI',
			'Docker',
			'Kubernetes',
			'AWS EKS',
			'AWS EC2',
			'AWS S3',
			'GitHub Actions',
			'Prometheus / Grafana',
		],
	},
	{
		title: 'Cloud & Data Products',
		skills: [
			'React Native',
			'TypeScript',
			'Django',
			'PostgreSQL',
			'Supabase',
			'MongoDB',
			'Streamlit',
			'Google Cloud SQL',
			'Google Cloud Storage',
			'Clerk Authentication',
			'Groq API',
		],
	},
	{
		title: 'Product & UI Design',
		skills: [
			'UI/UX Design',
			'Interaction Design',
			'One-Handed Navigation',
			'Information Architecture',
			'Prototyping',
			'Design Systems',
			'App Review Research',
			'Claude Design',
		],
	},
];

// The roles I'm looking for. `marks` are skills above, spelled the same way;
// `proof` is where I used them.
export const roles = [
	{
		name: 'Data analyst',
		marks: ['SQL', 'Python', 'Excel', 'Tableau', 'Tableau Stories', 'KPI Reporting', 'Dashboard Design', 'Stakeholder Reporting', 'Pandas', 'Data Cleaning', 'Data Validation', 'Source-to-Report QA', 'DuckDB', 'Hypothesis Testing', 'Difference-in-Differences'],
		proof: [
			{ title: 'Southwest', line: 'I followed 33 months of flights to see if assigned seats slowed them down.', href: '/projects/southwest-assigned-seating' },
			{ title: 'Avanthi', line: 'I turned messy fee and expense sheets into dashboards the school used.', href: '/#experience' },
		],
	},
	{
		name: 'Business analyst',
		marks: ['SQL', 'Excel', 'Tableau', 'KPI Reporting', 'Dashboard Design', 'Stakeholder Reporting', 'Data Validation', 'Source-to-Report QA', 'A/B Testing', 'Hypothesis Testing', 'OEC & Guardrail Metrics', 'Prototyping'],
		proof: [
			{ title: 'Sree Nirman', line: 'I put cost, labor and sales in one place, for the people who had to decide.', href: '/#experience' },
			{ title: 'FanHouse', line: 'Members spent more. I checked if the membership was why.', href: '/projects/fanhouse-membership-analysis' },
		],
	},
	{
		name: 'Data scientist',
		marks: ['SQL', 'Python', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'CatBoost', 'Regression', 'Classification', 'Feature Engineering', 'Model Evaluation', 'Computer Vision', 'Error Analysis', 'Causal Inference', 'A/B Testing', 'Hypothesis Testing', 'Propensity Score Matching', 'Difference-in-Differences', 'PyTorch', 'MLflow'],
		proof: [
			{ title: 'The loan forecast', line: 'A score looked too good. I found the leak and ran it all again.', href: '/projects/loan-default-forecasting' },
			{ title: 'PhotoCull', line: 'It finds the near-twins in your photos and suggests which to keep.', href: '/projects/photocull' },
		],
	},
	{
		name: 'Analytics engineer',
		marks: ['SQL', 'Python', 'Tableau', 'Pandas', 'Data Cleaning', 'Data Validation', 'Source-to-Report QA', 'ETL Workflows', 'dbt Core', 'BigQuery', 'DuckDB', 'Docker', 'GitHub Actions', 'PostgreSQL', 'Google Cloud Storage'],
		proof: [
			{ title: 'Sree Nirman', line: 'I cleaned 50K+ construction records so every zone counted costs the same way.', href: '/#experience' },
			{ title: 'Market Pulse', line: 'Job ads, collected and counted in PostgreSQL by a daily job.', href: '/projects/market-pulse-job-market-intelligence' },
		],
	},
	{
		name: 'Applied AI',
		marks: ['Python', 'Model Evaluation', 'Error Analysis', 'Computer Vision', 'Hugging Face', 'PyTorch', 'LoRA', 'QLoRA', 'RAG', 'FAISS', 'LLM-as-Judge', 'Prompt Engineering', 'Model Context Protocol (MCP)', 'On-Device AI (ExecuTorch, Whisper)', 'FastAPI', 'Docker', 'Streamlit', 'Groq API'],
		proof: [
			{ title: 'Lettersplus', line: 'My Android app. Its AI runs on the phone, not on a server.', href: '/projects/lookback-daily-memory-journal' },
			{ title: 'Story generation', line: 'I tuned a small model to stay in genre, then had an AI judge score it.', href: '/projects/genre-controlled-story-generation-qlora' },
		],
	},
	{
		name: 'Designer',
		marks: ['Dashboard Design', 'Tableau Stories', 'React Native', 'TypeScript', 'UI/UX Design', 'Interaction Design', 'One-Handed Navigation', 'Information Architecture', 'Prototyping', 'Design Systems', 'App Review Research', 'Claude Design'],
		proof: [
			{ title: 'Nothing X', line: 'I moved the buttons down to where my thumb already was.', href: '/projects/nothing-x-one-handed-redesign' },
			{ title: 'Lettersplus', line: 'My own app, from the bookshelf to the torn paper.', href: '/projects/lookback-daily-memory-journal' },
		],
	},
];
