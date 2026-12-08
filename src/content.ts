export type ConferenceId = "enginex";
export type PaletteId = "vino";
export type Language = "es" | "en";
export type Translation = { es: string; en: string };
export type Track = {
  title: string;
  titleEs: string;
  areas: string[];
};
export type Conference = {
  short: string;
  official: string;
  spanish: string;
  tagline: string;
  taglineEs: string;
  theme: Translation;
  about: Translation;
  mission: Translation;
  vision: Translation;
  objective: Translation;
  values: { en: string; es: string }[];
  tracks: Track[];
};

export const conferences: Record<ConferenceId, Conference> = {
  enginex: {
    short: "ENGINEX",
    official: "International Conference on Engineering Research and Next-Generation Technologies",
    spanish: "Conferencia Internacional de Investigación en Ingeniería y Tecnologías de Nueva Generación",
    tagline: "Advancing Engineering Beyond Boundaries.",
    taglineEs: "Impulsando la ingeniería más allá de las fronteras.",
    theme: {
      en: "Exploring New Frontiers in Engineering and Intelligent Technologies.",
      es: "Explorando nuevas fronteras en ingeniería y tecnologías inteligentes.",
    },
    about: {
      en: "ENGINEX is an international multidisciplinary scientific conference focused on advancing engineering research, emerging technologies, and the convergence of engineering disciplines. The conference brings together researchers, academics, engineers, industry specialists, and graduate students to present original scientific contributions, exchange knowledge, and explore new frontiers in engineering and technological development. ENGINEX aims to foster scientific excellence, interdisciplinary research, and international collaboration through the development of innovative methodologies, computational models, advanced technologies, and engineering solutions addressing complex global challenges.",
      es: "ENGINEX es una conferencia científica internacional y multidisciplinaria enfocada en impulsar la investigación en ingeniería, las tecnologías emergentes y la convergencia de distintas disciplinas. Reúne a investigadores, académicos, ingenieros, especialistas de la industria y estudiantes de posgrado para presentar contribuciones científicas originales, intercambiar conocimientos y explorar nuevas fronteras en ingeniería y desarrollo tecnológico. ENGINEX promueve la excelencia científica, la investigación interdisciplinaria y la colaboración internacional mediante metodologías innovadoras, modelos computacionales, tecnologías avanzadas y soluciones de ingeniería para desafíos globales complejos.",
    },
    mission: {
      en: "To advance the generation, dissemination, and international exchange of scientific and technological knowledge through the convergence of engineering disciplines, fostering research, academic collaboration, and the development of emerging technologies to address complex challenges of the present and future.",
      es: "Impulsar la generación, difusión y el intercambio internacional de conocimiento científico y tecnológico mediante la convergencia de disciplinas de ingeniería, fomentando la investigación, la colaboración académica y el desarrollo de tecnologías emergentes para afrontar desafíos complejos del presente y del futuro.",
    },
    vision: {
      en: "To become an internationally recognized reference in engineering research and innovation, distinguished by its scientific excellence, its capacity to integrate multiple disciplines, and its contribution to knowledge generation and the development of next-generation technologies with scientific, technological, and societal impact.",
      es: "Convertirse en un referente internacional de investigación e innovación en ingeniería, distinguido por su excelencia científica, su capacidad para integrar múltiples disciplinas y su contribución a la generación de conocimiento y al desarrollo de tecnologías de nueva generación con impacto científico, tecnológico y social.",
    },
    objective: {
      en: "To establish an international scientific platform for the presentation, discussion, and dissemination of original engineering research, advanced methodologies, and emerging technologies, promoting interdisciplinary collaboration and scientific advancement.",
      es: "Establecer una plataforma científica internacional para la presentación, discusión y difusión de investigaciones originales en ingeniería, metodologías avanzadas y tecnologías emergentes, promoviendo la colaboración interdisciplinaria y el avance científico.",
    },
    values: [
      { en: "Scientific excellence", es: "Excelencia científica" },
      { en: "Research integrity and reproducibility", es: "Integridad y reproducibilidad de la investigación" },
      { en: "Technological advancement", es: "Avance tecnológico" },
      { en: "Interdisciplinary convergence", es: "Convergencia interdisciplinaria" },
      { en: "Critical thinking and scientific exploration", es: "Pensamiento crítico y exploración científica" },
      { en: "International scientific cooperation", es: "Cooperación científica internacional" },
      { en: "Responsible engineering and sustainability", es: "Ingeniería responsable y sostenibilidad" },
    ],
    tracks: [
      { title: "Artificial Intelligence and Computational Intelligence", titleEs: "Inteligencia artificial e inteligencia computacional", areas: ["Machine Learning and Deep Learning", "Explainable Artificial Intelligence (XAI)", "Evolutionary Computation", "Swarm Intelligence", "Metaheuristic Optimization", "Generative Artificial Intelligence", "Hybrid Intelligent Systems", "Artificial General Intelligence Research"] },
      { title: "Computer Science and Advanced Computing", titleEs: "Ciencias de la computación y cómputo avanzado", areas: ["High-Performance Computing", "Distributed Computing", "Quantum Computing", "Knowledge Graphs and Semantic Web", "Computational Modeling", "Advanced Algorithms and Data Structures", "Human–Computer Interaction", "Cybersecurity and Privacy"] },
      { title: "Mathematical Modeling, Simulation and Optimization", titleEs: "Modelado matemático, simulación y optimización", areas: ["Mathematical and Computational Modeling", "Multiobjective Optimization", "Numerical Methods", "Stochastic Systems", "Discrete-Event Simulation", "Complex Systems", "Operations Research", "Digital Twin Technologies"] },
      { title: "Advanced Industrial and Manufacturing Engineering", titleEs: "Ingeniería industrial y de manufactura avanzada", areas: ["Intelligent Manufacturing Systems", "Industrial Digital Twins", "Predictive Maintenance", "Advanced Production Systems", "Industrial Artificial Intelligence", "Reliability Engineering", "Advanced Robotics", "Autonomous Manufacturing"] },
      { title: "Civil Engineering and Intelligent Infrastructure", titleEs: "Ingeniería civil e infraestructura inteligente", areas: ["Computational Structural Engineering", "Structural Health Monitoring", "Advanced Construction Technologies", "Intelligent Transportation Systems", "Smart and Resilient Infrastructure", "Geospatial Intelligence", "Infrastructure Digital Twins", "Computational Mechanics"] },
      { title: "Next-Generation Robotics and Autonomous Systems", titleEs: "Robótica de nueva generación y sistemas autónomos", areas: ["Autonomous Robotics", "Multi-Agent Systems", "Swarm Robotics", "Advanced Control Theory", "Unmanned Aerial Vehicles", "Intelligent Cyber-Physical Systems", "Human–Robot Collaboration", "Autonomous Navigation"] },
      { title: "Advanced Materials and Emerging Engineering Technologies", titleEs: "Materiales avanzados y tecnologías emergentes", areas: ["Nanomaterials and Nanotechnology", "Computational Materials Science", "Smart and Functional Materials", "Advanced Composite Materials", "Additive Manufacturing", "Materials Informatics", "Micro- and Nanofabrication", "Advanced Sensing Technologies"] },
      { title: "Energy Systems and Sustainable Engineering", titleEs: "Sistemas energéticos e ingeniería sostenible", areas: ["Intelligent Energy Systems", "Smart Grids", "Renewable Energy Optimization", "Environmental Modeling", "Climate Informatics", "Advanced Energy Storage", "Sustainable Process Engineering", "Water Resource Modeling"] },
      { title: "Biomedical Engineering and Computational Health", titleEs: "Ingeniería biomédica y salud computacional", areas: ["Biomedical Signal Processing", "Medical Artificial Intelligence", "Computational Health Sciences", "Computational Psychometrics", "Bioinformatics", "Digital Health Systems", "Medical Imaging", "Intelligent Assistive Technologies"] },
      { title: "Interdisciplinary Engineering and Frontier Technologies", titleEs: "Ingeniería interdisciplinaria y tecnologías de frontera", areas: ["Engineering Applications of Emerging Technologies", "Extended Reality (AR/VR/MR)", "Computational Social Science", "Agricultural Intelligence", "Precision Agriculture and Digital Twins", "Engineering Education Research", "Technology Convergence", "Engineering Applications of Complex Systems"] },
    ],
  },
};
