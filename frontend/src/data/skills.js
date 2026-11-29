// Shared by the 3D toolkit and its accessible component controls.
export const capabilitySkills = [
  {
    key: 'web', label: 'Web & apps', detail: 'Interfaces, APIs & application code', copy: 'The front end and the code that connects it to a working service.',
    groups: [
      { title: 'Web Technologies', skills: ['ReactJS', 'Next.js', 'Tailwind CSS', 'REST APIs', 'FastAPI', 'JavaScript', 'TypeScript'] },
      { title: 'Programming Languages', skills: ['Python', 'SQL', 'Bash', 'JavaScript', 'Java', 'TypeScript'] },
      { title: 'Version Control', skills: ['Git', 'GitHub'] },
      { title: 'Working Together', skills: ['Problem Solving', 'Teamwork', 'Adaptability', 'Communication'] },
    ],
  },
  {
    key: 'cloud', label: 'Cloud', detail: 'AWS & OCI infrastructure', copy: 'Platforms, deployment, and automation for running the product.',
    groups: [
      { title: 'Cloud Platforms', skills: ['AWS · primary focus', 'OCI', 'GCP', 'Microsoft Azure'] },
      { title: 'DevOps & Automation', skills: ['Terraform', 'Lambda', 'EventBridge', 'GCP Pub/Sub', 'Cloud Functions', 'Docker', 'Git/GitHub'] },
    ],
  },
  {
    key: 'ai', label: 'AI', detail: 'Assistants & automation', copy: 'Retrieval, model tuning, and machine learning tools I work with.',
    groups: [
      { title: 'AI/ML & GenAI', skills: ['Amazon Bedrock', 'Bedrock Knowledge Bases', 'OpenSearch', 'RAG Pipelines', 'Qwen3', 'LoRA/PEFT', 'PyTorch', 'Hugging Face Transformers', 'GGUF/Ollama', 'Prompt Engineering', 'TensorFlow', 'Keras', 'Scikit-learn'] },
    ],
  },
  {
    key: 'data', label: 'Data', detail: 'SQL, pipelines & analytics', copy: 'Moving, storing, and analysing data across cloud and database systems.',
    groups: [
      { title: 'Data & Analytics', skills: ['AWS Glue', 'Athena', 'Security Lake', 'BigQuery', 'ETL Workflows', 'Telemetry Parsing', 'Forecasting', 'Risk Scoring'] },
      { title: 'Databases', skills: ['Oracle DB', 'MySQL', 'MongoDB', 'DynamoDB', 'Neo4j'] },
    ],
  },
  {
    key: 'security', label: 'Security', detail: 'Cloud security & controls', copy: 'Security findings, shared schemas, and controls across cloud environments.',
    groups: [
      { title: 'Cloud & Cloud Security', skills: ['Prisma Cloud', 'Snyk', 'Qualys', 'AWS Security Hub', 'AWS Inspector', 'AWS Security Lake', 'AWS Config', 'OCSF', 'Microsegmentation NSG'] },
    ],
  },
];
