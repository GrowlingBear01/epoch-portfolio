/*
  EDIT YOUR PORTFOLIO HERE
  ------------------------
  Everything a visitor reads lives in this file.

  This is the TECHNICAL version, based on the CV (B.Tech CSE AIML, AI-ML
  internship, computer vision and full-stack projects).
  The earlier editorial version is saved at backup/content-editorial.js.
  To switch back, copy that file over content.js.

  Edit the person block once. Other fields reuse {{name}}, {{role}}, {{city}},
  {{availability}}, {{email}} and {{phone}} tokens, so one edit updates the page.
  No build step is needed: save this file, then reload the page.
*/

window.PORTFOLIO_CONTENT = {
  site: {
    brand: "EPOCH",
    title: "EPOCH — {{name}} · AI/ML & Software Portfolio",
    description: "Portfolio of {{name}}, an AI/ML and software developer working on computer vision, data science, full-stack and mobile projects.",
    footerNote: "EPOCH — every project starts a new era."
  },

  person: {
    name: "Nishant Kumar",
    role: "AI/ML and software developer",
    location: "Gwalior, India",
    availability: "Internships & full-time",
    email: "Nishant.k.singh50@gmail.com",
    phone: "+91 7974650135",
    github: "https://github.com/GrowlingBear01",
    linkedin: "https://www.linkedin.com/in/nishant-singh-000065298/"
  },

  nav: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" }
  ],
  navCta: "Let's connect",

  hero: {
    eyebrow: "{{role}} · {{city}}",
    index: "Portfolio / 2026",
    lines: ["TRAIN.", "BUILD.", "SHIP."],
    intro: "I'm {{name}}, an AI/ML and software developer with a B.Tech in Computer Science (AIML) at Amity University Madhya Pradesh. I train and evaluate models, build APIs and interfaces, and ship working systems across computer vision, data and web.",
    primaryCta: "See technical work",
    secondaryCta: "Let's connect",
    posterCaption: "Fig. 01 — Train, build, ship: the technical stack.",
    disciplines: ["Machine learning & computer vision", "Data science & analysis", "Full-stack & mobile development"]
  },

  ticker: [
    "Python",
    "Machine learning",
    "Computer vision",
    "Data science",
    "Full-stack development",
    "Docker & Kubernetes",
    "Android development"
  ],

  work: {
    eyebrow: "01 / Selected technical work",
    heading: "Built, tested, shipped.",
    intro: "Three engineering projects: a computer vision pipeline, a full-stack web application and an AI agent, each with the stack and the result in plain numbers.",
    note: "One prototype, one live demo and one project in progress.",
    cardCta: "View project",
    more: {
      label: "More on GitHub",
      items: [
        {
          title: "FitWave",
          type: "Flutter fitness app · Firebase",
          url: "https://github.com/GrowlingBear01/FitWave"
        },
        {
          title: "Change Detection",
          type: "Satellite imagery prototype · U-Net",
          url: "https://github.com/GrowlingBear01/GrowlingBear01-Change-Detection-for-Deforestation-and-Water-Reserves-from-Satellite-Image"
        },
        {
          title: "Customer Segmentation",
          type: "Clustering experiment · scikit-learn",
          url: "https://github.com/GrowlingBear01/Customer-Segmentation"
        },
        {
          title: "Handwritten Digit Clustering",
          type: "DBSCAN and PCA notebook",
          url: "https://github.com/GrowlingBear01/Handwritten-Digit-Clustering-DBSCAN-PCA-"
        }
      ]
    }
  },

  about: {
    eyebrow: "02 / About",
    heading: "Engineering with evidence.",
    body: [
      "B.Tech CSE (AIML) undergraduate at Amity University Madhya Pradesh, class of 2027. Focus: applied machine learning and the software around it — data preparation, model training, evaluation, interface.",
      "Completed an AI-ML internship at GlobalNext Consulting India (Aug–Sept 2025): emotion classification and data analysis. Also completed the AICTE AI-ML virtual internship. Working rule: report measured accuracy, name the limits, label the status."
    ],
    facts: [
      { label: "Based in", value: "{{city}}" },
      { label: "Studying", value: "B.Tech CSE (AIML), Amity University" },
      { label: "Graduating", value: "2027" },
      { label: "CGPA", value: "7.56 / 10.0" },
      { label: "Experience", value: "AI-ML Intern, GNCIPL (Aug–Sept 2025)" },
      { label: "Tech stack", value: "Python, SQL, React, FastAPI, Docker, Git" }
    ],
    note: "Certifications: data science, Docker and Kubernetes, machine learning and image processing, and Android development."
  },

  projects: [
    {
      id: "cropsafe-advisor",
      number: "01",
      label: "Project 01",
      badge: "Prototype",
      title: "CropSafe Advisor",
      type: "Computer vision",
      focus: "AI / CV",
      stage: "Prototype",
      summary: "A two-stage vision pipeline that detects a leaf, classifies the plant disease across 38 classes and returns treatment and prevention guidance.",
      image: "assets/project-cropsafe.svg",
      imageAlt: "Abstract poster with a green leaf inside a detection box, an orange sun and the words CropSafe Advisor.",
      accent: "#FF5A1F",
      tags: ["YOLOv11n", "EfficientNet-B0", "Gemini", "OpenCV", "Hugging Face"],
      links: [
        { label: "View GitHub repository", url: "https://github.com/GrowlingBear01/CropSafe_Advisor" }
      ],
      details: {
        brief: "Plant diseases are easier to treat when caught early. CropSafe takes a leaf photo, locates the leaf, classifies the disease and explains the next step.",
        approach: "Object detection runs first with YOLOv11n. The cropped leaf goes to EfficientNet-B0, trained on 54K+ PlantVillage images across 38 classes. A Gemini layer turns the prediction into treatment and prevention advice. The demo is deployed on Hugging Face Spaces.",
        outcome: "The classifier reaches 90.74% test accuracy on the PlantVillage benchmark. That benchmark uses controlled photos, not field images, so field performance is a separate question. The app is a working prototype.",
        deliverables: [
          "Two-stage YOLOv11n and EfficientNet-B0 pipeline",
          "54K+ PlantVillage images across 38 classes",
          "90.74% test accuracy on the benchmark",
          "Gemini advisory layer and Hugging Face Spaces demo"
        ],
        note: "Status: prototype. The 90.74% test accuracy is measured on the PlantVillage benchmark, which uses controlled photos, not field images."
      }
    },
    {
      id: "matty-design-tool",
      number: "02",
      label: "Project 02",
      badge: "Live demo",
      title: "Matty Design Tool",
      type: "Full-stack web app",
      focus: "Web engineering",
      stage: "Live demo",
      summary: "A full-stack graphic design editor with a canvas engine, authentication, image uploads, saved designs and PNG/PDF export.",
      image: "assets/project-matty.svg",
      imageAlt: "Abstract design-editor window with a selected orange circle, acid star and the word Matty.",
      accent: "#2C4BFF",
      tags: ["React", "Vite", "Konva.js", "Node.js", "Express", "MongoDB", "Docker"],
      links: [
        { label: "View GitHub repository", url: "https://github.com/GrowlingBear01/matty-design-tool" },
        { label: "Open live demo", url: "https://matty-design-tool-eight.vercel.app/" }
      ],
      details: {
        brief: "Matty runs a graphic design editor in the browser: start from a template, edit on a canvas, save the work and export it without installing software.",
        approach: "The editor uses a React and Vite front end with a Konva.js canvas. A Node.js and Express API stores designs in MongoDB. JWT authentication protects user data, Cloudinary handles image uploads, and Docker Compose runs the full stack.",
        outcome: "The app supports templates, undo/redo, image uploads, design storage and PNG/PDF export. A live demo is available, and the full source is on GitHub.",
        deliverables: [
          "Interactive Konva.js canvas",
          "Templates, undo/redo and saved designs",
          "JWT authentication and Cloudinary uploads",
          "PNG/PDF export and Docker Compose setup"
        ],
        note: "Status: live demo. You can open the deployed app and explore the editor directly."
      }
    },
    {
      id: "sahayak-ai",
      number: "03",
      label: "Project 03",
      badge: "In progress",
      title: "SahayakAI",
      type: "Bilingual AI assistant",
      focus: "AI agent",
      stage: "In progress",
      summary: "A Hindi and English voice assistant that plans tasks with an LLM, validates form fields and asks for human approval before any submission.",
      image: "assets/project-sahayak.svg",
      imageAlt: "Abstract poster with two speech bubbles, sound waves, a check mark and the words Sahayak AI.",
      accent: "#D8FF3E",
      tags: ["React", "FastAPI", "Gemini", "SSE", "Speech APIs"],
      links: [
        { label: "View GitHub repository", url: "https://github.com/GrowlingBear01/SahayakAI" }
      ],
      details: {
        brief: "Public services are harder to use when the language or the form is unfamiliar. SahayakAI explores how a voice-first assistant can help people find information and complete a form with confidence.",
        approach: "A React and Vite front end connects to a FastAPI orchestrator. Gemini turns typed or spoken requests into a structured plan, validates workflow fields and streams progress with Server-Sent Events. The current demo runs with a deterministic mock browser agent, with optional TinyFish integration.",
        outcome: "The prototype supports Hindi and English typed requests, speech recognition, text-to-speech, approval gates, task stopping and evidence-based verification for the demo form. It is still in progress, with mock browser actions in the current demo.",
        deliverables: [
          "Hindi and English voice and typed input",
          "Structured Gemini planning and field validation",
          "Human approval before form fill or submit",
          "FastAPI orchestration with SSE progress updates"
        ],
        note: "Status: in progress. The current demo runs with a mock browser agent, so it does not submit real forms."
      }
    }
  ],

  contact: {
    eyebrow: "03 / Contact",
    heading: "Have a technical problem to solve?",
    body: "I'm open to AI/ML engineering, data science, full-stack, backend and mobile development roles, plus internships and full-time positions. Tell me the problem, the data or the stack, and how I can help.",
    emailLabel: "Email me directly",
    copyLabel: "Copy email",
    copiedLabel: "Email copied",
    links: [
      { label: "GitHub", url: "https://github.com/GrowlingBear01" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/nishant-singh-000065298/" },
      { label: "Resume", url: "https://nishant-portfolio-indol.vercel.app/resume.pdf" }
    ],
    form: {
      nameLabel: "Your name",
      namePlaceholder: "Ada Lovelace",
      emailLabel: "Your email",
      emailPlaceholder: "ada@example.com",
      messageLabel: "What are you working on?",
      messagePlaceholder: "A role, a dataset, a system to build...",
      submitLabel: "Open email draft",
      note: "This form does not send data to a server. It opens a draft in your email app.",
      status: "Opening your email app. If nothing happens, use the direct email link."
    },
    details: [
      { label: "Based in", value: "{{city}}" },
      { label: "Availability", value: "{{availability}}" },
      { label: "Phone", value: "{{phone}}" }
    ],
    footnote: "Open to remote, hybrid and on-site opportunities."
  },

  footer: {
    tagline: "Train. Build. Ship.",
    backToTop: "Back to top"
  },

  dialog: {
    closeLabel: "Close project",
    briefLabel: "The problem",
    approachLabel: "How I built it",
    outcomeLabel: "What came out",
    deliverablesLabel: "Highlights",
    prevLabel: "Previous project",
    nextLabel: "Next project"
  }
};
