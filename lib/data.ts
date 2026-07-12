export type Project = {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  outcome: string;
  tech: string[];
  visual: "rag" | "fraud" | "eval" | "runtime";
  detail: {
    role: string;
    focus: string[];
  };
};

export const projects: Project[] = [
  {
    id: "agentic-rag",
    index: "01",
    title: "Agentic RAG Support Assistant",
    category: "Agentic AI · RAG · Enterprise Search",
    description:
      "An enterprise AI assistant that retrieves governed knowledge across multiple internal sources, generates grounded answers with citations, and escalates uncertain cases through controlled workflows.",
    outcome: "Grounded answers with citations across governed enterprise knowledge.",
    tech: ["LangGraph", "OpenAI", "Pinecone", "AWS", "Step Functions", "Glue", "S3", "MLflow"],
    visual: "rag",
    detail: {
      role: "Architecture, retrieval design, agent orchestration, evaluation",
      focus: [
        "Multi-source retrieval over governed internal knowledge with access-aware indexing.",
        "Grounded generation with inline citations and refusal paths for low-confidence answers.",
        "Escalation workflows that route uncertain cases to humans through Step Functions.",
        "Continuous evaluation of groundedness, relevance, and citation accuracy in MLflow.",
      ],
    },
  },
  {
    id: "fraud-intelligence",
    index: "02",
    title: "Real-Time Fraud Risk Intelligence",
    category: "Machine Learning · Financial Services · Real-Time Inference",
    description:
      "A production fraud-risk system that combines transaction, behavioral, device, merchant, and velocity signals to prioritize suspicious activity with low-latency predictions.",
    outcome: "Low-latency risk scoring that prioritizes suspicious activity as it happens.",
    tech: ["Python", "XGBoost", "Kafka", "Spark", "AWS", "Kubernetes", "MLflow"],
    visual: "fraud",
    detail: {
      role: "Model development, feature engineering, real-time serving",
      focus: [
        "Streaming feature computation over transaction, device, merchant, and velocity signals.",
        "Gradient-boosted risk models tuned for precision at strict latency budgets.",
        "Kubernetes-served inference with canary rollout and versioned model registry.",
        "Drift monitoring and champion–challenger evaluation in production.",
      ],
    },
  },
  {
    id: "eval-platform",
    index: "03",
    title: "Production AI Evaluation Platform",
    category: "LLM Evaluation · Observability · MLOps",
    description:
      "A runtime evaluation workflow for monitoring agent behavior, tool usage, policy adherence, prompt versions, and response quality using built-in and custom judges.",
    outcome: "Runtime visibility into agent quality, policy adherence, and regressions.",
    tech: ["MLflow", "LangGraph", "LLM-as-a-Judge", "RAGAS", "DeepEval", "Streamlit"],
    visual: "eval",
    detail: {
      role: "Evaluation design, judge calibration, observability tooling",
      focus: [
        "Trace-level capture of agent steps, tool calls, and prompt versions.",
        "Built-in and custom LLM judges scoring groundedness, safety, and task completion.",
        "Regression gates that compare prompt and model versions before promotion.",
        "Dashboards surfacing quality trends, failure clusters, and judge disagreement.",
      ],
    },
  },
  {
    id: "agent-runtime",
    index: "04",
    title: "Cloud-Native Agent Runtime",
    category: "AWS · Agent Infrastructure · Deployment",
    description:
      "A cloud-native agent deployment architecture exploring managed runtime, memory, tools, observability, evaluation, and production governance.",
    outcome: "A managed path from agent prototype to governed production runtime.",
    tech: ["AWS AgentCore", "Lambda", "ECR", "Bedrock", "Docker", "CI/CD"],
    visual: "runtime",
    detail: {
      role: "Platform architecture, deployment automation, governance design",
      focus: [
        "Managed agent runtime with isolated sessions, memory, and tool access.",
        "Containerized deployment through ECR with CI/CD promotion gates.",
        "Centralized observability across traces, latency, cost, and tool errors.",
        "Governance controls for identity, permissions, and audit in production.",
      ],
    },
  },
];

export type Experience = {
  years: string;
  company: string;
  role: string;
  domains: string[];
  note: string;
};

export const experience: Experience[] = [
  {
    years: "2013 — 2017",
    company: "Amazon",
    role: "Software Engineer",
    domains: ["Retail Analytics", "Distributed Systems"],
    note: "Large-scale software engineering for retail systems — services, data, and reliability at volume.",
  },
  {
    years: "2018 — 2019",
    company: "Molina Healthcare",
    role: "Data Science & Machine Learning",
    domains: ["Healthcare Intelligence", "Predictive Modeling"],
    note: "Predictive modeling on clinical and claims data to support healthcare decisions.",
  },
  {
    years: "2019 — 2023",
    company: "Verizon",
    role: "Data Science & ML Engineering",
    domains: ["Telecommunications", "Enterprise Platforms"],
    note: "Machine learning engineering across network intelligence and enterprise-scale data platforms.",
  },
  {
    years: "2023 — PRESENT",
    company: "Discover",
    role: "Senior AI/ML Engineer",
    domains: ["Fraud & Risk", "Generative AI", "Agentic Systems"],
    note: "Real-time fraud intelligence, generative AI, and agentic systems in production at Discover Financial Services.",
  },
];

export type Capability = {
  index: string;
  title: string;
  blurb: string;
  tech: string[];
};

export const capabilities: Capability[] = [
  {
    index: "01",
    title: "Machine Learning",
    blurb: "Predictive modeling from problem framing through feature engineering, training, and validation.",
    tech: ["Python", "Scikit-learn", "XGBoost", "PyTorch", "SQL"],
  },
  {
    index: "02",
    title: "Generative AI",
    blurb: "LLM applications with grounded generation, structured outputs, and controlled behavior.",
    tech: ["OpenAI", "Bedrock", "LangGraph", "Prompt Engineering"],
  },
  {
    index: "03",
    title: "Agentic Systems",
    blurb: "Agents that retrieve knowledge, use tools, retain context, and operate safely in enterprises.",
    tech: ["LangGraph", "AgentCore", "Tool Use", "Memory"],
  },
  {
    index: "04",
    title: "Retrieval-Augmented Generation",
    blurb: "Retrieval pipelines that turn governed documents into cited, verifiable answers.",
    tech: ["Pinecone", "Embeddings", "Chunking", "Reranking"],
  },
  {
    index: "05",
    title: "MLOps & Model Governance",
    blurb: "Versioned, reproducible model lifecycles with registries, rollouts, and audit trails.",
    tech: ["MLflow", "GitHub Actions", "Docker", "Airflow"],
  },
  {
    index: "06",
    title: "Cloud AI Architecture",
    blurb: "AWS-native AI systems designed for scale, cost, and operational clarity.",
    tech: ["AWS", "SageMaker", "Lambda", "EKS", "Step Functions"],
  },
  {
    index: "07",
    title: "Real-Time Data & Inference",
    blurb: "Streaming features and low-latency scoring for decisions made in milliseconds.",
    tech: ["Kafka", "Spark", "Kubernetes", "Redshift", "Glue"],
  },
  {
    index: "08",
    title: "LLM Evaluation & Observability",
    blurb: "Judges, traces, and metrics that make AI quality measurable in production.",
    tech: ["RAGAS", "DeepEval", "LLM-as-a-Judge", "MLflow", "Streamlit"],
  },
];

export const roles = [
  "MACHINE LEARNING",
  "AGENTIC AI",
  "GENERATIVE AI",
  "MLOPS",
  "CLOUD AI SYSTEMS",
];

export const loaderLabels = [
  "Loading models",
  "Connecting systems",
  "Evaluating signals",
  "Deploying intelligence",
];

export const principles = [
  {
    title: "BUILD FOR PRODUCTION",
    body: "Models create value only when they operate reliably inside real workflows.",
  },
  {
    title: "EVALUATE CONTINUOUSLY",
    body: "AI quality must be measured beyond offline experiments.",
  },
  {
    title: "DESIGN FOR TRUST",
    body: "Grounding, observability, governance, and human oversight are part of the system — not afterthoughts.",
  },
];

export const contact = {
  email: "iahmedsyed8@gmail.com",
  linkedin: "[LINKEDIN URL]", // PLACEHOLDER — replace with real profile URL
  github: "https://github.com/ahmeosye",
  githubLabel: "GITHUB.COM/AHMEOSYE",
  resume: "[DOWNLOAD RESUME]", // PLACEHOLDER — point at the resume file
};

export const navLinks = [
  { label: "Work", href: "#work", index: "01" },
  { label: "Experience", href: "#experience", index: "02" },
  { label: "Capabilities", href: "#capabilities", index: "03" },
  { label: "About", href: "#about", index: "04" },
  { label: "Contact", href: "#contact", index: "05" },
];
