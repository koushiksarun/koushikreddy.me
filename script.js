const loader = document.getElementById("loader");
const soundToggle = document.getElementById("sound-toggle");
const bookViewer = document.getElementById("book-viewer");
const bookClose = document.getElementById("book-close");
const panelKicker = document.getElementById("panel-kicker");
const panelTitle = document.getElementById("panel-title");
const panelBody = document.getElementById("panel-body");
const panelTags = document.getElementById("panel-tags");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const libraryPanels = {
  summary: {
    kicker: "Summary",
    title: "Python Test Engineer focused on automation and production quality.",
    lead: "Nearly two years of experience in automated testing, Python and Bash scripting, CI/CD, log analysis, and distributed-system debugging.",
    body: [
      "Python Test Engineer experienced in pytest automation, API testing, production issue triage, root cause analysis, and Git-based code review.",
      "Raised unit test coverage to approximately 80%, ran suites in Jenkins CI/CD, and helped reduce production defects by roughly 25%."
    ],
    cards: [
      { label: "AUTOMATION", title: "pytest + Python", text: "Unit, integration, API, regression, test maintenance, and Python automation scripts." },
      { label: "QUALITY", title: "Log Analysis", text: "Production debugging across service logs, network logs, SSH, and event history." },
      { label: "DELIVERY", title: "Jenkins CI/CD", text: "Test execution in Jenkins and GitHub Actions with Docker and infrastructure automation." }
    ],
    tags: ["4.0 GPA", "Python", "pytest", "Jenkins", "Test Automation"]
  },
  education: {
    kicker: "Education",
    title: "University of North Texas, M.S. Information Science.",
    lead: "The academic track supports AI systems, retrieval, analytics, databases, and cloud computing.",
    body: [
      "Master of Science in Information Science at the University of North Texas, Denton, TX.",
      "Graduated May 2026 with a 4.0 GPA."
    ],
    cards: [
      { label: "PROGRAM", title: "M.S. Information Science", text: "Graduate study focused on data, AI, analytics, and information systems." },
      { label: "GRADUATION", title: "May 2026", text: "Completed the master's program with strong academic performance." },
      { label: "PERFORMANCE", title: "4.0 GPA", text: "Coursework centered on AI, analytics, retrieval, data systems, and cloud computing." }
    ],
    tags: ["UNT", "M.S. Information Science", "May 2026", "4.0 GPA"]
  },
  coursework: {
    kicker: "Coursework",
    title: "Graduate work focused on information systems and applied technology.",
    lead: "Academic study supports software quality, data systems, analytics, and cloud foundations.",
    body: [
      "Coursework includes Machine Learning, Data Analytics, Information Retrieval, Database Systems, and Cloud Computing.",
      "The focus has been balancing analytical depth with practical AI engineering and deployable systems."
    ],
    cards: [
      { label: "INTELLIGENCE", title: "Machine Learning", text: "Modeling, training, evaluation, and prediction-oriented workflows." },
      { label: "RETRIEVAL", title: "Information Retrieval", text: "Retrieval thinking that supports semantic search and RAG systems." },
      { label: "SYSTEMS", title: "Databases + Cloud", text: "Database systems and cloud computing foundations for deployable AI software." }
    ],
    tags: ["Machine Learning", "Data Analytics", "Information Retrieval", "Cloud Computing"]
  },
  skills: {
    kicker: "Skills",
    title: "Built across test automation, backend systems, and CI/CD.",
    lead: "The stack covers automated testing, scripting, debugging, APIs, databases, containers, and delivery workflows.",
    body: [
      "Programming: Python, Bash/Shell scripting, SQL, JavaScript, and TypeScript.",
      "Testing: pytest, unit, integration, API, regression, test case development, test execution, maintenance, and automation scripts.",
      "Delivery and systems: Git, GitHub, Jenkins, GitHub Actions, Docker, AWS, Terraform, Linux, SSH, FastAPI, Flask, REST, GraphQL, MQTT, PostgreSQL, MySQL, InfluxDB, Jira, and Agile/Scrum."
    ],
    cards: [
      { label: "TESTING", title: "pytest + API Testing", text: "Unit, integration, REST/GraphQL API, and regression test automation." },
      { label: "DEBUGGING", title: "Logs + Root Cause", text: "Service and network log analysis, SSH access, defect triage, and bug reporting." },
      { label: "DELIVERY", title: "Jenkins + AWS", text: "CI/CD pipelines, Docker services, Terraform infrastructure, and Linux environments." }
    ],
    tags: ["Python", "pytest", "Jenkins", "Docker", "AWS", "SQL"]
  },
  experience: {
    kicker: "Experience",
    title: "Test engineering across distributed production systems.",
    lead: "Experience in automated daily checks, production triage, API testing, CI/CD, Docker, AWS, and Terraform.",
    body: [
      "GreyOrange, Python Test Engineer, May 2026 to Present: analyze service and network logs for a 385-robot warehouse platform, triage 40-50 production issues weekly, and verify PostgreSQL data after fixes.",
      "Sithafal Technologies, Python Test Engineer, May 2023 to July 2024: increased pytest coverage to approximately 80%, maintained Jenkins test jobs, and tested REST and GraphQL APIs."
    ],
    cards: [
      { label: "GREYORANGE", title: "Production Quality", text: "Python/Bash checks, InfluxQL tracing, SSH log pulls, MQTT recovery SOPs, and PostgreSQL verification." },
      { label: "SITHAFAL", title: "pytest + Jenkins", text: "Raised coverage to around 80%, maintained Jenkins jobs, and tested 15+ REST and GraphQL APIs." },
      { label: "ROLE PATTERN", title: "Test Systems Builder", text: "Comfortable across test code, production logs, APIs, databases, CI/CD, and infrastructure." }
    ],
    tags: ["GreyOrange", "Sithafal", "pytest", "Jenkins", "PostgreSQL"]
  },
  projects: {
    kicker: "Projects",
    title: "Selected work in test automation and agentic research.",
    lead: "Projects demonstrate pytest automation, CI/CD, Docker, AWS deployment, vector search, and model-service integration.",
    body: [
      "SLIME - Full-Stack Chatbot Platform: added pytest coverage and request tracing for FastAPI, then configured GitHub Actions for build, test, and AWS deployment.",
      "Agentic Research Assistant: built a Python service supporting OpenAI or Anthropic models with LangGraph, LangChain, and FAISS for document search and summarization."
    ],
    cards: [
      { label: "CHATBOT", title: "SLIME - Full-Stack Platform", text: "pytest, FastAPI tracing, GitHub Actions, Docker, AWS, and embedding-based retrieval." },
      { label: "RESEARCH AI", title: "Agentic Research Assistant", text: "Python service with interchangeable OpenAI/Anthropic models, LangGraph, LangChain, and FAISS." }
    ],
    tags: ["SLIME", "pytest", "GitHub Actions", "Docker", "LangChain", "FAISS"]
  },
  certifications: {
    kicker: "Certifications",
    title: "Credential proof across testing, Python, and AWS.",
    lead: "The resume includes ISTQB testing certification, Python training, and AWS Associate certification.",
    body: [
      "ISTQB Certified Tester Foundation Level (CTFL).",
      "Python Programming - Coursera.",
      "AWS Certified Developer - Associate."
    ],
    cards: [
      { label: "ISTQB", title: "Certified Tester Foundation Level", text: "Foundation-level software testing certification." },
      { label: "COURsera", title: "Python Programming", text: "Python development and programming fundamentals." },
      { label: "AWS", title: "Certified Developer - Associate", text: "AWS application development and cloud fundamentals." }
    ],
    tags: ["ISTQB CTFL", "Python", "AWS Developer Associate"]
  },
  contact: {
    kicker: "Contact",
    title: "Open to Python test and quality engineering opportunities.",
    lead: "Best fit: Python Test Engineer, SDET, QA Automation, API Testing, CI/CD, and production quality roles.",
    body: [
      "Available for test automation and quality engineering opportunities involving pytest, Python scripting, API testing, CI/CD, and distributed production systems.",
      "Email: koushikchess12@gmail.com. Phone: +1 (940) 287-4359. GitHub: koushiksarun. LinkedIn: koushik-sarun-reddy-741b86309."
    ],
    cards: [
      { label: "EMAIL", title: "koushikchess12@gmail.com", text: "Best channel for test engineering, automation, and quality roles." },
      { label: "PHONE", title: "+1 (940) 287-4359", text: "Available for recruiting conversations and technical discussions." },
      { label: "LOCATION", title: "Chicago, IL", text: "Open to remote test engineering opportunities." }
    ],
    tags: ["Chicago, IL", "Python Testing", "pytest", "Jenkins", "GitHub"]
  }
};

const panelContexts = {
  summary: [
    {
      eyebrow: "WHY THIS MATTERS",
      title: "LLM, RAG, and computer vision systems",
      text: "The through-line is building useful AI systems: LLM-powered apps, retrieval pipelines, semantic search, and computer vision workflows.",
      cards: [
        { label: "PROFILE", title: "Python Test Engineer", text: "Automation, pytest, production debugging, APIs, and CI/CD delivery." },
        { label: "SIGNAL", title: "4.0 Graduate Track", text: "M.S. Information Science at UNT, graduated May 2026." },
        { label: "DIRECTION", title: "AI Systems", text: "Focused on intelligent software that automates concrete workflows." }
      ],
    },
    {
      eyebrow: "OPERATING MODE",
      title: "Models plus retrieval plus APIs",
      text: "I like connecting model behavior, embeddings, vector search, APIs, and the user-facing layer so the final result feels usable.",
      cards: [
        { label: "TOOLS", title: "Python + FastAPI", text: "Core stack for AI services, automation, and backend workflows." },
        { label: "TESTING", title: "pytest + APIs", text: "Unit, integration, REST/GraphQL, and regression test workflows." },
        { label: "PRODUCT", title: "React", text: "Frontend surfaces for making AI tools accessible." }
      ],
    },
  ],
  education: [
    {
      eyebrow: "ACADEMIC BASE",
      title: "University of North Texas",
      text: "M.S. Information Science with a 4.0 GPA, graduated May 2026, centered on AI, analytics, information retrieval, databases, and cloud systems.",
      cards: [
        { label: "DEGREE", title: "M.S. Information Science", text: "Graduate program connecting data, information systems, and applied technical delivery." },
        { label: "PERFORMANCE", title: "4.0 GPA", text: "Strong academic consistency while building AI projects and internship experience." },
        { label: "GRADUATION", title: "May 2026", text: "Completed the master's program at UNT." }
      ],
    },
    {
      eyebrow: "LEARNING THESIS",
      title: "From retrieval to AI products",
      text: "The degree supports the portfolio: data analytics, information retrieval, database thinking, cloud computing, and practical AI execution.",
      cards: [
        { label: "DATA", title: "Analytics Foundation", text: "Work across data analysis and evidence-driven decisions." },
        { label: "RETRIEVAL", title: "Information Retrieval", text: "Search, ranking, and retrieval thinking for RAG systems." },
        { label: "DELIVERY", title: "Cloud Computing", text: "Coursework is paired with deployable AI workflow projects." }
      ],
    },
  ],
  coursework: [
    {
      eyebrow: "CORE MODULES",
      title: "Machine learning, retrieval, and cloud systems",
      text: "Coursework covers Machine Learning, Data Analytics, Information Retrieval, Database Systems, and Cloud Computing.",
      cards: [
        { label: "ML", title: "Machine Learning", text: "Modeling, training, evaluation, and prediction-oriented workflows." },
        { label: "IR", title: "Information Retrieval", text: "Search and retrieval foundations for semantic AI workflows." },
        { label: "ANALYTICS", title: "Data Analytics", text: "Analyzing datasets with practical decision-oriented methods." }
      ],
    },
    {
      eyebrow: "DELIVERY STACK",
      title: "The parts around the model",
      text: "The practical edge is knowing how data, database, cloud, and API layers support the AI feature.",
      cards: [
        { label: "DB", title: "Database Systems", text: "Data organization, retrieval, and backend product structure." },
        { label: "API", title: "FastAPI Services", text: "Backend interfaces for AI inference and application workflows." },
        { label: "CLOUD", title: "Cloud Computing", text: "Deployment and operational thinking for software delivery." }
      ],
    },
  ],
  skills: [
    {
      eyebrow: "TECHNICAL STACK",
      title: "AI systems plus backend delivery",
      text: "Core stack includes Python, C++, SQL, JavaScript, Java, TypeScript, PyTorch, TensorFlow, Scikit-Learn, FastAPI, React.js, and cloud tooling.",
      cards: [
        { label: "AI / ML", title: "PyTorch + TensorFlow", text: "Deep learning, generative AI, NLP, computer vision, and model optimization." },
        { label: "FRONTEND", title: "React.js", text: "Interfaces and frontend flows for practical AI-enabled products." },
        { label: "BACKEND", title: "FastAPI + Supabase", text: "REST APIs, database-backed features, and AI service infrastructure." }
      ],
    },
    {
      eyebrow: "INTEGRATION LAYER",
      title: "LLM workflows and automation",
      text: "Hands-on exposure includes pytest, Python/Bash automation, REST/GraphQL APIs, Docker, Jenkins, GitHub Actions, AWS, Terraform, and Linux.",
      cards: [
        { label: "TESTING", title: "pytest + APIs", text: "Unit, integration, REST/GraphQL, and regression test workflows." },
        { label: "DEBUGGING", title: "Logs + Root Cause", text: "Service/network log analysis, SSH, defect triage, and bug reporting." },
        { label: "AUTOMATION", title: "Docker + CI/CD", text: "Jenkins, GitHub Actions, AWS, Terraform, and repeatable delivery." }
      ],
    },
  ],
  experience: [
    {
      eyebrow: "CURRENT ROLE",
      title: "GreyOrange - Python Test Engineer",
      text: "Automated daily platform checks, analyzed service/network logs, and triaged production issues for a distributed 385-robot warehouse platform.",
      cards: [
        { label: "AUTOMATION", title: "Python + Bash Checks", text: "Turned a 15-minute manual check into a roughly one-minute automated run." },
        { label: "TRIAGE", title: "Log Analysis", text: "Separated network failures from application bugs using service logs and SSH." },
        { label: "QUALITY", title: "PostgreSQL + InfluxQL", text: "Verified task/inventory data and traced rack, tote, and robot events." }
      ],
    },
    {
      eyebrow: "FOUNDATION ROLE",
      title: "Sithafal Technologies - Python Test Engineer",
      text: "Built pytest unit and integration coverage, maintained Jenkins test jobs, tested APIs, and ran services in Docker on AWS.",
      cards: [
        { label: "AUTOMATION", title: "pytest Coverage", text: "Raised unit test coverage to around 80% and cut production bugs by roughly 25%." },
        { label: "APIS", title: "REST + GraphQL", text: "Built and tested 15+ APIs across Python and Node.js client applications." },
        { label: "DELIVERY", title: "Jenkins + Docker", text: "Maintained CI test jobs and ran services in Docker on AWS." }
      ],
    },
  ],
  projects: [
    {
      eyebrow: "CHATBOT QUALITY",
      title: "SLIME - Full-Stack Chatbot Platform",
      text: "Added pytest coverage and request tracing to FastAPI, then set up CI/CD deployment to AWS.",
      cards: [
        { label: "TESTING", title: "pytest + FastAPI", text: "Regression coverage and request tracing for easier issue detection." },
        { label: "CI/CD", title: "GitHub Actions", text: "Build, test, and AWS deployment only after passing checks." },
        { label: "RUNTIME", title: "Docker", text: "Dockerized frontend and backend services." }
      ],
    },
    {
      eyebrow: "RESEARCH AI",
      title: "Agentic Research Assistant",
      text: "Built a Python service supporting interchangeable OpenAI or Anthropic models with FAISS vector search.",
      cards: [
        { label: "STACK", title: "LangGraph + LangChain", text: "Agentic orchestration and model-service integration." },
        { label: "SEARCH", title: "FAISS", text: "Vector search for document retrieval." },
        { label: "OUTPUT", title: "Summarization", text: "Automated extraction and summarization workflows." }
      ],
    },
  ],
  certifications: [
    {
      eyebrow: "CERTIFICATION LEDGER",
      title: "Data, ML, and Azure AI credentials",
      text: "The resume-backed certification shelf highlights credentials across data analytics, machine learning, and AI fundamentals.",
      cards: [
        { label: "ISTQB", title: "Certified Tester Foundation Level", text: "Foundation-level software testing certification." },
        { label: "COURsera", title: "Python Programming", text: "Python development and programming fundamentals." },
        { label: "AWS", title: "Certified Developer - Associate", text: "AWS application development and cloud fundamentals." }
      ],
    },
    {
      eyebrow: "RESUME SOURCE",
      title: "Full details in the latest PDF",
      text: "The Resume button opens the integrated PDF with the complete certification list and profile details.",
      cards: [
        { label: "SOURCE", title: "Latest Resume", text: "The site uses the updated resume PDF." },
        { label: "FOCUS", title: "AI / Data / Cloud", text: "Credentials support the same role direction as the projects." },
        { label: "PROOF", title: "Credential Cards", text: "Each certificate is shown as a direct evidence card." }
      ],
    },
  ],
  contact: [
    {
      eyebrow: "OPEN CHANNELS",
      title: "AI, data, and software opportunities",
      text: "Available for internships and AI/ML engineering opportunities involving machine learning, intelligent products, automation, and analytics.",
      cards: [
        { label: "EMAIL", title: "koushikchess12@gmail.com", text: "Best direct channel for roles, interviews, and project conversations." },
        { label: "PHONE", title: "+1 (940) 287-4359", text: "Available for recruiting and role-fit discussions." },
        { label: "LOCATION", title: "Chicago, IL", text: "Open to remote test engineering opportunities." }
      ],
    },
    {
      eyebrow: "PROFILES",
      title: "Public technical presence",
      text: "GitHub: koushiksarun. LinkedIn: koushik-sarun-reddy-741b86309.",
      cards: [
        { label: "GITHUB", title: "koushiksarun", text: "Project code, experiments, and implementation artifacts." },
        { label: "LINKEDIN", title: "koushik-sarun-reddy-741b86309", text: "Professional profile, education, and experience overview." },
        { label: "RESUME", title: "Resume Ready", text: "The portfolio is structured around resume sections and role evidence." }
      ],
    },
  ],
};

document.body.classList.add("is-loading");

const hideLoader = () => {
  if (!loader) {
    document.body.classList.remove("is-loading");
    return;
  }

  loader.classList.add("is-hidden");
  document.body.classList.remove("is-loading");
};

window.addEventListener("load", () => {
  window.setTimeout(hideLoader, prefersReducedMotion ? 120 : 1200);
});

let audioContext;
let masterGain;
let noiseSource;
let lowpassFilter;
let ambienceEnabled = false;

const createBrownNoise = (context) => {
  const bufferSize = context.sampleRate * 2;
  const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0;

  for (let i = 0; i < bufferSize; i += 1) {
    const white = Math.random() * 2 - 1;
    lastOut = (lastOut + (0.02 * white)) / 1.02;
    data[i] = lastOut * 3.5;
  }

  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  return source;
};

const setSoundButton = (enabled) => {
  if (!soundToggle) {
    return;
  }

  soundToggle.textContent = enabled ? "Sound On" : "Sound";
  soundToggle.classList.toggle("is-active", enabled);
  soundToggle.setAttribute("aria-pressed", String(enabled));
};

const enableAmbience = async () => {
  if (!soundToggle) {
    return;
  }

  if (!audioContext) {
    audioContext = new window.AudioContext();
    masterGain = audioContext.createGain();
    lowpassFilter = audioContext.createBiquadFilter();
    lowpassFilter.type = "lowpass";
    lowpassFilter.frequency.value = 520;
    masterGain.gain.value = 0.018;
    noiseSource = createBrownNoise(audioContext);
    noiseSource.connect(lowpassFilter);
    lowpassFilter.connect(masterGain);
    masterGain.connect(audioContext.destination);
    noiseSource.start();
  }

  await audioContext.resume();
  ambienceEnabled = true;
  setSoundButton(true);
};

const disableAmbience = async () => {
  if (!audioContext) {
    ambienceEnabled = false;
    setSoundButton(false);
    return;
  }

  await audioContext.suspend();
  ambienceEnabled = false;
  setSoundButton(false);
};

if (soundToggle) {
  setSoundButton(false);
  soundToggle.addEventListener("click", async () => {
    if (ambienceEnabled) {
      await disableAmbience();
    } else {
      await enableAmbience();
    }
  });
}

const sectionPanels = {
  summary: {
    kicker: "Summary",
    title: "Python Test Engineer focused on automation and production quality.",
    lead: "Summary",
    body: [
      "Python Test Engineer with nearly two years of experience writing automated tests, Python and Bash scripts, and fixes for production systems.",
      "Raised pytest coverage to approximately 80%, ran suites in Jenkins CI/CD, and helped reduce production defects by roughly 25%."
    ],
    cards: [
      { label: "FOCUS", title: "pytest + Python", text: "Unit, integration, API, regression, test maintenance, and automation scripts." },
      { label: "DEBUGGING", title: "Production Triage", text: "Service and network log analysis, SSH debugging, root cause analysis, and bug reporting." },
      { label: "DELIVERY", title: "Jenkins CI/CD", text: "CI/CD test execution with Docker, AWS, Terraform, Git, and Linux." }
    ],
    tags: ["Python", "pytest", "Jenkins", "Test Automation"]
  },
  education: {
    kicker: "Education",
    title: "University of North Texas",
    lead: "Education",
    body: [
      "Master of Science in Information Science, University of North Texas, Denton, TX.",
      "Graduated May 2026 with a 4.0 GPA."
    ],
    cards: [
      { label: "DEGREE", title: "M.S. Information Science", text: "Graduate program at the University of North Texas." },
      { label: "GRADUATION", title: "May 2026", text: "Completed the master's program with strong academic performance." },
      { label: "GPA", title: "4.0", text: "Coursework centered on AI, analytics, retrieval, data systems, and cloud computing." }
    ],
    tags: ["UNT", "M.S. Information Science", "May 2026", "4.0 GPA"]
  },
  coursework: {
    kicker: "Coursework",
    title: "Coursework",
    lead: "Coursework",
    body: [
      "Machine Learning, Data Analytics, Information Retrieval, Database Systems, and Cloud Computing."
    ],
    cards: [
      { label: "AI", title: "Machine Learning", text: "Modeling, training, evaluation, and prediction-oriented workflows." },
      { label: "SEARCH", title: "Information Retrieval", text: "Retrieval thinking that supports semantic search and RAG systems." },
      { label: "SYSTEMS", title: "Databases + Cloud", text: "Database systems and cloud computing foundations for deployable AI software." }
    ],
    tags: ["Machine Learning", "Data Analytics", "Information Retrieval", "Cloud Computing"]
  },
  skills: {
    kicker: "Skills",
    title: "Technical Skills",
    lead: "Skills",
    body: [
      "Programming: Python, Bash/Shell scripting, SQL, JavaScript, and TypeScript.",
      "Testing: pytest, unit, integration, API, regression, test case development, test execution, test maintenance, and automation scripts.",
      "Systems and delivery: Git, GitHub, Jenkins, GitHub Actions, Docker, AWS, Terraform, Linux, SSH, FastAPI, Flask, REST APIs, GraphQL, MQTT, PostgreSQL, MySQL, InfluxDB, Jira, and Agile/Scrum."
    ],
    cards: [
      { label: "TESTING", title: "pytest + API Testing", text: "Unit, integration, REST/GraphQL API, and regression test automation." },
      { label: "DEBUGGING", title: "Logs + Root Cause", text: "Production log analysis, SSH access, defect triage, and bug reporting." },
      { label: "DELIVERY", title: "Jenkins + AWS", text: "CI/CD pipelines, Docker services, Terraform, Linux, and AWS infrastructure." }
    ],
    tags: ["Python", "pytest", "Jenkins", "Docker", "AWS", "SQL"]
  },
  experience: {
    kicker: "Experience",
    title: "Professional Experience",
    lead: "Experience",
    body: [
      "GreyOrange, Python Test Engineer, May 2026 to Present.",
      "Sithafal Technologies, Python Test Engineer, May 2023 to July 2024."
    ],
    cards: [
      { label: "GREYORANGE", title: "Production Quality", text: "Python/Bash checks, InfluxQL tracing, SSH log analysis, MQTT recovery, and PostgreSQL verification." },
      { label: "SITHAFAL", title: "pytest + Jenkins", text: "Raised coverage to around 80%, maintained Jenkins jobs, and tested 15+ REST and GraphQL APIs." }
    ],
    tags: ["GreyOrange", "Sithafal", "pytest", "Jenkins", "PostgreSQL"]
  },
  projects: {
    kicker: "Projects",
    title: "Selected Projects",
    lead: "Resume projects spanning test automation, CI/CD, and agentic research.",
    body: [
      "SLIME is a full-stack chatbot platform where I added pytest coverage and request tracing for FastAPI, plus GitHub Actions deployment to AWS.",
      "The Agentic Research Assistant uses Python, LangGraph, LangChain, and FAISS with interchangeable OpenAI or Anthropic models."
    ],
    cards: [
      { label: "CHATBOT", title: "SLIME - Full-Stack Platform", text: "pytest, FastAPI tracing, GitHub Actions, Docker, AWS, and embedding-based retrieval.", link: "https://github.com/koushiksarun", linkText: "Open GitHub" },
      { label: "RESEARCH AI", title: "Agentic Research Assistant", text: "Python service with interchangeable OpenAI/Anthropic models, LangGraph, LangChain, and FAISS.", link: "https://github.com/koushiksarun", linkText: "Open GitHub" }
    ],
    tags: ["SLIME", "pytest", "GitHub Actions", "Docker", "LangChain", "FAISS"]
  },
  certifications: {
    kicker: "Certifications",
    title: "Certifications",
    lead: "Credential proof from the latest resume.",
    body: [
      "ISTQB Certified Tester Foundation Level (CTFL).",
      "Python Programming - Coursera.",
      "AWS Certified Developer - Associate."
    ],
    cards: [
      { label: "ISTQB", title: "Certified Tester Foundation Level", text: "Foundation-level software testing certification." },
      { label: "COURsera", title: "Python Programming", text: "Python development and programming fundamentals." },
      { label: "AWS", title: "Certified Developer - Associate", text: "AWS application development and cloud fundamentals." }
    ],
    tags: ["Google", "IBM", "Microsoft AI-900", "Coursera"]
  }
};

const renderCard = (card) => `
  <article class="record-card">
    ${card.image ? `<img class="project-preview" src="${card.image}" alt="${card.title} preview">` : ""}
    <span>${card.label}</span>
    <strong>${card.title}</strong>
    <p>${card.text}</p>
    ${card.link ? `<a href="${card.link}" target="_blank" rel="noreferrer">${card.linkText || "Open"}</a>` : ""}
  </article>
`;

const renderPanel = (key) => {
  const panel = sectionPanels[key];
  if (!panel || !bookViewer || !panelKicker || !panelTitle || !panelBody || !panelTags) {
    return;
  }

  panelKicker.textContent = panel.kicker;
  panelTitle.textContent = panel.title;
  const lead = panel.lead ? `<p class="panel-lead">${panel.lead}</p>` : "";
  const body = panel.body.map((text) => `<p>${text}</p>`).join("");
  const cards = panel.cards.map(renderCard).join("");
  panelBody.innerHTML = `
    ${lead}
    <div class="panel-copy">${body}</div>
    <div class="record-grid">${cards}</div>
  `;
  panelTags.innerHTML = "";
  bookViewer.hidden = false;
  bookViewer.classList.remove("is-opening");
  void bookViewer.offsetWidth;
  bookViewer.classList.add("is-opening");
};

if (bookClose && bookViewer) {
  bookClose.addEventListener("click", () => {
    bookViewer.classList.remove("is-opening");
    bookViewer.hidden = true;
  });
}

window.addEventListener("library-panel-select", (event) => {
  const key = event.detail?.panel;
  if (key) {
    renderPanel(key);
  }
});

const chatAssistant = document.getElementById("chat-assistant");
const chatLauncher = document.getElementById("chat-launcher");
const chatPanel = document.getElementById("chat-panel");
const chatClose = document.getElementById("chat-close");
const chatMessages = document.getElementById("chat-messages");
const chatSuggestions = document.getElementById("chat-suggestions");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatSubmit = chatForm?.querySelector("button");
let assistantThinking = false;

const assistantSuggestions = [
  "What roles is Koushik a fit for?",
  "Tell me about his GreyOrange experience.",
  "What testing experience does he have?",
  "What is his test automation stack?",
  "How can I contact him?"
];

const assistantKnowledge = [
  {
    keywords: ["chatbot", "slime", "project", "architecture", "app", "pytest"],
    answer: "SLIME is Koushik's full-stack chatbot project. On the quality side, it includes pytest tests for the FastAPI API, request tracing for easier regression detection, Dockerization of the frontend and backend, GitHub Actions build/test/deploy workflows, and AWS deployment."
  },
  {
    keywords: ["greyorange", "robot", "production", "warehouse", "log", "mqtt", "influx"],
    answer: "At GreyOrange, Koushik analyzes service and network logs for a distributed warehouse platform running 385 robots. He triages 40-50 production issues weekly, traces rack, tote, and robot events with InfluxQL, verifies inventory data in PostgreSQL, and uses MQTT to document conveyor recovery procedures."
  },
  {
    keywords: ["api", "rest", "graphql", "integration", "test"],
    answer: "Koushik has tested 15+ REST and GraphQL APIs in Python and Node.js. His testing experience includes unit, integration, API, and regression testing, test maintenance, defect reproduction, bug reporting, and keeping Jenkins suites up to date."
  },
  {
    keywords: ["rag", "retrieval", "embedding", "vector", "langchain", "faiss"],
    answer: "Koushik built an Agentic Research Assistant using Python, LangGraph, LangChain, and FAISS. The service supports interchangeable OpenAI or Anthropic models and automates document summarization and extraction."
  },
  {
    keywords: ["sithafal", "jenkins", "coverage", "fastapi", "docker", "terraform"],
    answer: "At Sithafal Technologies, Koushik wrote pytest unit and integration tests for FastAPI services, increased coverage to around 80%, maintained Jenkins test jobs, tested REST and GraphQL APIs, and used Docker, AWS, and Terraform to run and configure environments."
  },
  {
    keywords: ["skill", "stack", "technology", "tech", "language", "tools"],
    answer: "Koushik's stack includes Python, Bash, SQL, pytest, unit/integration/API/regression testing, Git/GitHub, Jenkins, GitHub Actions, Docker, AWS EC2/S3/Lambda, Terraform, Linux, SSH, FastAPI, Flask, REST, GraphQL, MQTT, PostgreSQL, MySQL, InfluxDB, Jira, and Agile/Scrum."
  },
  {
    keywords: ["role", "fit", "job", "intern", "position", "hire"],
    answer: "Best-fit roles include Python Test Engineer, SDET, QA Automation Engineer, API Test Engineer, CI/CD Test Engineer, and Software Quality Engineer."
  },
  {
    keywords: ["experience", "hirello", "sithafal", "internship", "work"],
    answer: "Koushik is a Python Test Engineer at GreyOrange since May 2026, working on automated checks, service/network logs, production issue triage, MQTT, and PostgreSQL. From May 2023 to July 2024, he worked as a Python Test Engineer at Sithafal Technologies on pytest, Jenkins, APIs, Docker, AWS, and Terraform."
  },
  {
    keywords: ["education", "university", "unt", "degree", "gpa", "graduate"],
    answer: "Koushik graduated in May 2026 with an M.S. in Information Science from the University of North Texas with a 4.0 GPA. His coursework included Machine Learning, Data Analytics, Information Retrieval, Database Systems, and Cloud Computing."
  },
  {
    keywords: ["project", "projects", "research", "traffic", "computer vision", "cv"],
    answer: "His featured projects include SLIME, a full-stack chatbot platform with pytest, request tracing, GitHub Actions, Docker, and AWS, and an Agentic Research Assistant built with Python, LangGraph, LangChain, and FAISS."
  },
  {
    keywords: ["contact", "email", "phone", "linkedin", "github", "reach"],
    answer: "You can reach Koushik at koushikchess12@gmail.com or +1 (940) 287-4359. GitHub: github.com/koushiksarun. LinkedIn: linkedin.com/in/koushik-sarun-reddy-741b86309."
  },
  {
    keywords: ["resume", "download", "cv"],
    answer: "Use the Resume button in the top-right corner. Show Resume opens a visual preview, and Download Resume downloads the PDF."
  }
];

const escapeHtml = (value) => value
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&#039;");

const appendChatMessage = (role, text) => {
  if (!chatMessages) {
    return;
  }

  const message = document.createElement("div");
  message.className = `chat-message chat-message-${role}`;
  message.innerHTML = `<p>${escapeHtml(text)}</p>`;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return message;
};

const setSuggestionActive = (text) => {
  if (!chatSuggestions) {
    return;
  }

  chatSuggestions.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("is-active", button.textContent === text);
  });
};

const setAssistantThinking = (thinking) => {
  assistantThinking = thinking;
  chatAssistant?.classList.toggle("is-thinking", thinking);

  if (chatInput) {
    chatInput.disabled = thinking;
  }

  if (chatSubmit) {
    chatSubmit.disabled = thinking;
    chatSubmit.textContent = thinking ? "Thinking" : "Send";
  }
};

const appendTypingMessage = () => {
  if (!chatMessages) {
    return null;
  }

  const message = document.createElement("div");
  message.className = "chat-message chat-message-assistant chat-message-typing";
  message.innerHTML = "<span></span><span></span><span></span>";
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return message;
};

const getAssistantAnswer = (question) => {
  const normalized = question.toLowerCase();
  let bestMatch = null;
  let bestScore = 0;

  assistantKnowledge.forEach((item) => {
    const score = item.keywords.reduce((total, keyword) => (
      normalized.includes(keyword) ? total + keyword.length : total
    ), 0);

    if (score > bestScore) {
      bestScore = score;
      bestMatch = item;
    }
  });

  if (bestMatch) {
    return bestMatch.answer;
  }

  return "I can help with Koushik's resume, pytest and API testing, Jenkins CI/CD, Python scripting, production debugging, projects, experience, or contact details.";
};

const askAssistant = (question) => {
  const trimmed = question.trim();
  if (!trimmed || assistantThinking) {
    return;
  }

  setSuggestionActive(trimmed);
  appendChatMessage("user", trimmed);
  setAssistantThinking(true);
  const typingMessage = appendTypingMessage();

  window.setTimeout(() => {
    typingMessage?.remove();
    appendChatMessage("assistant", getAssistantAnswer(trimmed));
    setAssistantThinking(false);
    chatInput?.focus();
  }, Math.min(900, 360 + trimmed.length * 12));
};

const setChatOpen = (open) => {
  if (!chatAssistant || !chatPanel || !chatLauncher) {
    return;
  }

  chatAssistant.classList.toggle("is-open", open);
  chatPanel.hidden = !open;
  chatLauncher.setAttribute("aria-expanded", String(open));

  if (open) {
    window.setTimeout(() => chatInput?.focus(), 80);
  }
};

if (chatAssistant && chatLauncher && chatPanel && chatMessages && chatSuggestions && chatForm && chatInput) {
  assistantSuggestions.forEach((suggestion) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = suggestion;
    button.addEventListener("click", () => askAssistant(suggestion));
    chatSuggestions.appendChild(button);
  });

  appendChatMessage("assistant", "Hi, I am SLIME AI. Ask me about Koushik's resume, test automation, Jenkins, Python, or production debugging experience.");

  chatLauncher.addEventListener("click", () => {
    setChatOpen(chatPanel.hidden);
  });

  chatClose?.addEventListener("click", () => setChatOpen(false));

  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = chatInput.value;
    chatInput.value = "";
    askAssistant(question);
  });
}

if (prefersReducedMotion) {
  hideLoader();
}
