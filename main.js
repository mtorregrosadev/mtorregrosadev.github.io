(function () {
  'use strict';

  // ── Translations (loaded from translations.json) ─────────────
  // Fallback keeps the page renderable when opened via file:// without a server.
  // translations.json is the canonical source — edit that, not this object.
  const FALLBACK = {
    en: {
      "nav-about": "About", "nav-skills": "Skills", "nav-experience": "Experience",
      "nav-projects": "Projects", "nav-contact": "Contact",
      "hero-eyebrow": "Hello, I'm", "hero-role": "// Junior Developer · CS Student",
      "hero-tagline": "I build things that solve real problems — from AI apps to hackathon wins.",
      "hero-cta-work": "View work ↓", "hero-cta-contact": "Get in touch",
      "hero-terminal": "> print('Ready for new challenges')",
      "about-toolbar-loc": "📍 Montgat, Catalonia", "about-toolbar-status": "💻 Open to opportunities",
      "about-role": "// Junior Developer · CS Student",
      "about-bio": "Computer Engineering student at La Salle Campus Barcelona (2025–2029), passionate about building tech with real impact. I collaborate as a developer at Folderly, have worked on embedded systems at MICA ECO (C++ / ESP32), taught programming at Algorithmics, and won awards at hackathons. I enjoy projects that promote sustainability, efficiency, and social good — always learning, always shipping.",
      "skills-lang-label": "Languages", "skills-lang-sort": "sorted by proficiency",
      "skills-cat-fw": "Frameworks & Libraries", "skills-cat-cloud": "Cloud & IoT",
      "skills-cat-tools": "Tools & OS", "skills-cat-certs": "Certifications",
      "exp-toolbar-count": "4 positions", "exp-toolbar-sort": "Sort: recent",
      "exp-folderly-role": "Collaborator & Developer", "exp-folderly-company": "Folderly",
      "exp-folderly-period": "September 2026 — Present",
      "exp-folderly-b1": "Collaborating on cross-platform mobile development with <strong>React Native</strong> and <strong>Expo</strong> for the student organization app.",
      "exp-folderly-b2": "Implementing offline-first data sync with <strong>PowerSync</strong> and <strong>Supabase</strong>, and automating build pipelines.",
      "exp-algo-role": "Summer Camp Programming Teacher", "exp-algo-company": "Algorithmics Barcelona",
      "exp-algo-period": "May 2026 — October 2026 · Barcelona",
      "exp-algo-b1": "Teaching <strong>programming</strong>, computational thinking, and game development to students aged 6–18 in small, dynamic groups.",
      "exp-algo-b2": "Translating complex technical concepts (logic, algorithms) into engaging lessons using innovative methodologies.",
      "exp-mica-role": "Engineering Apprentice", "exp-mica-company": "MICA ECO",
      "exp-mica-period": "May 2025 — January 2026 · Barcelona",
      "exp-mica-b1": "Embedded software development with <strong>C++</strong> for <strong>ESP32</strong> microcontrollers on the Mica water recirculation system.",
      "exp-mica-b2": "System architecture design leveraging <strong>FreeRTOS</strong> and <strong>PlatformIO</strong> for real-time task management.",
      "exp-mica-b3": "Hands-on experience with <strong>Git / GitHub</strong> for version control, issue tracking and collaborative workflows.",
      "exp-sales-role": "Youth Activity Monitor", "exp-sales-company": "CJS Som-hi Tots!",
      "exp-sales-period": "July 2023 — June 2025 · Barcelona",
      "exp-sales-b1": "Planning and running educational activities and summer camps for children.",
      "exp-sales-b2": "Managing groups of children, resolving conflicts, and communicating with families.",
      "footer-built": "Built with retro vibes", "cv-link-label": "Download CV",
      "proj-alvolant-card": "Live bus-service preparation and navigation with GTFS, traffic data and resilient realtime updates.",
      "proj-alvolant-desc": "iPhone-first companion for preparing and following bus services across Barcelona's integrated transport network. Combines live GTFS and traffic data, route setup and resilient navigation in an Expo/React Native app backed by FastAPI.",
      "proj-clawd-desc": "Dashboard to see how much Claude usage you have left in real time.",
      "projects-more": "More projects",
      "project-details": "Details",
      "project-github": "GitHub ↗",
      "project-website": "Website ↗",
      "project-demo": "Open demo ↗",
      "project-media-image": "Image",
      "project-media-video": "Video",
      "project-media-zoom": "Enlarge image",
      "project-media-previous": "Previous media",
      "project-media-next": "Next media",
      "proj-rodinguer-award": "🏆 Winner MLH — Rodi HackEPS 2026",
      "proj-rodinguer-watch": "Watch 3D render",
      "proj-rodinguer-alt": "Rödinguer · 3D vehicle reconstruction",
      "proj-rodinguer-card": "AI-assisted vehicle inspections for Rodi Motor Services, with 360° damage detection, 3D reconstruction and inspection certificates on Solana.",
      "proj-rodinguer-desc": "Built with my team at HackEPS 2026 for Rodi Motor Services. Rödinguer reads tyre markings, detects bodywork damage from a 360° video and reconstructs the vehicle in 3D with Gaussian splatting. We won the Solana implementation prize. The project records each inspection report’s hash on Solana devnet.",
      "proj-multitarget-alt": "MultiTarget home, calendar and grades on a phone",
      "proj-multitarget-card": "Deadlines, timetable, grade forecasts and push notifications from Moodle and the secretary’s office, in one app. Built with Jordi Portabella.",
      "proj-multitarget-desc": "University companion I built with Jordi Portabella, already in daily use. The Flutter app (iOS, Android and web) gathers deliveries, timetables, exams and grades from Moodle and the secretary’s office. It forecasts each subject’s grade from the course guide’s evaluation scheme, tells you what you still need to pass and lets you simulate scenarios without touching the real grades. New grades and deadlines arrive as push notifications that open the exact grade or rubric. Behind it run a self-hosted Supabase backend, a Go sync service with rate limiting and a circuit breaker so the university is never flooded, a Python bridge with an MCP server that lets Claude, ChatGPT or Aria read your courses, and an optional .NET desktop agent.",
      "proj-aria-alt": "Aria’s interactive whiteboard with graphs and code",
      "proj-aria-card": "A voice tutor who explains at a whiteboard: plots, 3D surfaces, circuits, algorithms and code that run live while she talks.",
      "proj-aria-desc": "A study companion you talk to. Aria listens and answers out loud with Gemini Live, looks at the window you share and fills a board with about twenty kinds of interactive card: worked steps, 3D surfaces, circuits that conduct, algorithms running on real data, protocols as short films and a PIC18F4321 board that runs your assembly in a simulator. Teacher mode explains and checks you follow; Study mode asks the questions. She signs in with MultiTarget, so she knows your subjects, notes and calendar, and Claude or ChatGPT can draw on the same board through MCP. Private beta, open to MultiTarget users.",
      "proj-aria-watch": "Watch Aria",
      "proj-aria-access": "Private beta · MultiTarget users",
      "proj-nearhere-card": "My first big project, written by hand from scratch: a Python and Flet app that uses AI to find sustainable places near you.",
      "proj-nearhere-desc": "My first big project, and the first app I wrote by hand from scratch. Near Here is a mobile app in Python and Flet that uses AI to help you discover sustainable places nearby. I built it as my High School Research Project (2024–2025).",
      "cert-english": "English B2.2",
      "pc-open": "Open the project on the screen", "pc-menu-file": "File", "pc-menu-edit": "Edit",
      "pc-menu-view": "View", "pc-menu-special": "Special", "pc-empty-trash": "Empty Trash",
      "pc-restart": "Restart", "pc-shutdown": "Shut Down", "pc-trash": "Trash",
      "pc-hello": "hello!", "pc-welcome": "Welcome", "pc-loading": "loading projects...",
      "pc-cap-aria": "voice tutor with a whiteboard", "pc-cap-multitarget": "grades and alerts", "pc-cap-alvolant": "buses in real time",
      "pc-cap-rodinguer": "3D car from a video", "pc-cap-near-here": "sustainable places nearby"
    },
    es: {
      "nav-about": "Sobre mí", "nav-skills": "Habilidades", "nav-experience": "Experiencia",
      "nav-projects": "Proyectos", "nav-contact": "Contacto",
      "hero-eyebrow": "Hola, soy", "hero-role": "// Junior Developer · Estudiante de CS",
      "hero-tagline": "Construyo cosas que resuelven problemas reales — de apps de IA a premios en hackathons.",
      "hero-cta-work": "Ver proyectos ↓", "hero-cta-contact": "Contactar",
      "hero-terminal": "> print('Ready for new challenges')",
      "about-toolbar-loc": "📍 Montgat, Cataluña", "about-toolbar-status": "💻 Abierto a oportunidades",
      "about-role": "// Junior Developer · Estudiante de CS",
      "about-bio": "Estudiante de Ingeniería Informática en La Salle Campus Barcelona (2025–2029), apasionado por crear tecnología con impacto real. Colaboro como desarrollador en Folderly, he trabajado en sistemas embebidos en MICA ECO (C++ / ESP32), enseñado programación en Algorithmics y ganado premios en hackathons. Me interesan proyectos que promueven la sostenibilidad, la eficiencia y el bien social — siempre aprendiendo, siempre construyendo.",
      "skills-lang-label": "Lenguajes", "skills-lang-sort": "ordenados por nivel",
      "skills-cat-fw": "Frameworks y Librerías", "skills-cat-cloud": "Cloud e IoT",
      "skills-cat-tools": "Herramientas y SO", "skills-cat-certs": "Certificaciones",
      "exp-toolbar-count": "4 posiciones", "exp-toolbar-sort": "Orden: reciente",
      "exp-folderly-role": "Colaborador y Desarrollador", "exp-folderly-company": "Folderly",
      "exp-folderly-period": "Septiembre 2026 — Presente",
      "exp-folderly-b1": "Colaboración en el desarrollo móvil multiplataforma con <strong>React Native</strong> y <strong>Expo</strong> para la app de organización de estudiantes.",
      "exp-folderly-b2": "Implementación de sincronización offline-first con <strong>PowerSync</strong> y <strong>Supabase</strong>, y automatización de builds.",
      "exp-algo-role": "Profesor de Programación de Campamento de Verano", "exp-algo-company": "Algorithmics Barcelona",
      "exp-algo-period": "Mayo 2026 — Octubre 2026 · Barcelona",
      "exp-algo-b1": "Enseñanza de <strong>programación</strong>, pensamiento computacional y desarrollo de videojuegos a estudiantes de 6 a 18 años en grupos dinámicos.",
      "exp-algo-b2": "Transformación de conceptos técnicos complejos (lógica, algoritmos) en lecciones atractivas con metodologías innovadoras.",
      "exp-mica-role": "Becario de Ingeniería", "exp-mica-company": "MICA ECO",
      "exp-mica-period": "Mayo 2025 — Enero 2026 · Barcelona",
      "exp-mica-b1": "Desarrollo de software embebido con <strong>C++</strong> para microcontroladores <strong>ESP32</strong> en el sistema de recirculación de agua Mica.",
      "exp-mica-b2": "Diseño de arquitectura de sistema utilizando <strong>FreeRTOS</strong> y <strong>PlatformIO</strong> para gestión de tareas en tiempo real.",
      "exp-mica-b3": "Experiencia práctica con <strong>Git / GitHub</strong> para control de versiones, seguimiento de issues y flujos de trabajo colaborativos.",
      "exp-sales-role": "Monitor de Tiempo Libre", "exp-sales-company": "CJS Som-hi Tots!",
      "exp-sales-period": "Julio 2023 — Junio 2025 · Barcelona",
      "exp-sales-b1": "Planificación y dinamización de actividades educativas y campamentos de verano para niños.",
      "exp-sales-b2": "Gestión de grupos de niños, resolución de conflictos y comunicación con las familias.",
      "footer-built": "Hecho con vibes retro", "cv-link-label": "Descargar CV",
      "proj-alvolant-card": "Preparación y navegación de servicios de autobús con GTFS, tráfico y actualizaciones resilientes en tiempo real.",
      "proj-alvolant-desc": "Aplicación para iPhone que permite preparar y seguir servicios de autobús en la red de transporte integrada de Barcelona. Combina datos GTFS y de tráfico en directo, configuración de rutas y navegación resiliente mediante Expo/React Native y un BFF FastAPI.",
      "proj-clawd-desc": "Dashboard para ver cuánto uso de Claude te queda en tiempo real.",
      "projects-more": "Más proyectos",
      "project-details": "Detalles",
      "project-github": "GitHub ↗",
      "project-website": "Web ↗",
      "project-demo": "Abrir demo ↗",
      "project-media-image": "Imagen",
      "project-media-video": "Vídeo",
      "project-media-zoom": "Ampliar imagen",
      "project-media-previous": "Elemento anterior",
      "project-media-next": "Elemento siguiente",
      "proj-rodinguer-award": "🏆 Winner MLH — Rodi HackEPS 2026",
      "proj-rodinguer-watch": "Ver render 3D",
      "proj-rodinguer-alt": "Rödinguer · Reconstrucción 3D del vehículo",
      "proj-rodinguer-card": "Inspección de vehículos con IA para Rodi Motor Services, con detección de daños en 360°, reconstrucción 3D y certificados de inspección en Solana.",
      "proj-rodinguer-desc": "Proyecto que desarrollé con mi equipo en la HackEPS 2026 para Rodi Motor Services. Rödinguer lee los códigos de los neumáticos, detecta daños en la carrocería a partir de un vídeo 360° y reconstruye el vehículo en 3D con Gaussian splatting. Ganamos el premio a la implementación de Solana. El proyecto registra el hash de cada informe de inspección en la red de pruebas de Solana.",
      "proj-multitarget-alt": "Inicio, calendario y notas de MultiTarget en el móvil",
      "proj-multitarget-card": "Entregas, horario, previsión de notas y notificaciones de Moodle y la secretaría, en una sola app. Desarrollada con Jordi Portabella.",
      "proj-multitarget-desc": "Asistente universitario que desarrollé con Jordi Portabella y que ya se usa a diario. La app Flutter (iOS, Android y web) reúne entregas, horarios, exámenes y notas de Moodle y de la secretaría. Calcula la previsión de cada asignatura según el esquema de evaluación de la guía docente, te dice qué te falta para aprobar y te deja simular escenarios sin tocar las notas reales. Las notas y entregas nuevas llegan como notificaciones que abren la nota o la rúbrica exacta. Por detrás hay un backend Supabase autoalojado, un servicio de sincronización en Go con limitador de peticiones y circuit breaker para no saturar nunca a la universidad, un puente en Python con un servidor MCP para que Claude, ChatGPT o Aria lean tus asignaturas, y un agente de escritorio opcional en .NET.",
      "proj-aria-alt": "Pizarra interactiva de Aria con gráficas y código",
      "proj-aria-card": "Tutora por voz que explica en una pizarra: gráficas, superficies 3D, circuitos, algoritmos y código que se ejecutan mientras habla.",
      "proj-aria-desc": "Una compañera de estudio con la que hablas. Aria escucha y responde en voz alta con Gemini Live, mira la ventana que compartes y llena una pizarra con una veintena de tipos de tarjeta interactiva: pasos resueltos, superficies 3D, circuitos que conducen, algoritmos sobre datos reales, protocolos como pequeñas películas y una placa PIC18F4321 que ejecuta tu ensamblador en un simulador. El modo Profesora explica y comprueba que lo sigues; el modo Estudio te pregunta a ti. Entra con MultiTarget, así que conoce tus asignaturas, apuntes y calendario, y Claude o ChatGPT pueden dibujar en la misma pizarra a través de MCP. Beta privada, abierta a usuarios de MultiTarget.",
      "proj-aria-watch": "Ver a Aria",
      "proj-aria-access": "Beta privada · usuarios de MultiTarget",
      "proj-nearhere-card": "Mi primer gran proyecto, programado a mano desde cero: una app en Python y Flet que usa IA para encontrar lugares sostenibles cerca de ti.",
      "proj-nearhere-desc": "Mi primer gran proyecto y la primera app que programé a mano desde cero. Near Here es una app móvil en Python y Flet que usa IA para ayudarte a descubrir lugares sostenibles cercanos. La desarrollé como Trabajo de Investigación de Bachillerato (2024–2025).",
      "cert-english": "Inglés B2.2",
      "pc-open": "Abre el proyecto de la pantalla", "pc-menu-file": "Archivo", "pc-menu-edit": "Edición",
      "pc-menu-view": "Ver", "pc-menu-special": "Especial", "pc-empty-trash": "Vaciar papelera",
      "pc-restart": "Reiniciar", "pc-shutdown": "Apagar", "pc-trash": "Papelera",
      "pc-hello": "¡hola!", "pc-welcome": "Bienvenido/a", "pc-loading": "cargando proyectos...",
      "pc-cap-aria": "tutora de voz con pizarra", "pc-cap-multitarget": "notas y avisos", "pc-cap-alvolant": "buses en tiempo real",
      "pc-cap-rodinguer": "coche 3D desde un vídeo", "pc-cap-near-here": "sitios sostenibles cerca"
    },
    ca: {
      "nav-about": "Sobre mi", "nav-skills": "Habilitats", "nav-experience": "Experiència",
      "nav-projects": "Projectes", "nav-contact": "Contacte",
      "hero-eyebrow": "Hola, soc", "hero-role": "// Junior Developer · Estudiant de CS",
      "hero-tagline": "Construeixo coses que solucionen problemes reals — d'apps d'IA a premis en hackathons.",
      "hero-cta-work": "Veure projectes ↓", "hero-cta-contact": "Contactar",
      "hero-terminal": "> print('Ready for new challenges')",
      "about-toolbar-loc": "📍 Montgat, Catalunya", "about-toolbar-status": "💻 Obert a oportunitats",
      "about-role": "// Junior Developer · Estudiant de CS",
      "about-bio": "Estudiant d'Enginyeria Informàtica a La Salle Campus Barcelona (2025–2029), apassionat per crear tecnologia amb impacte real. Col·laboro com a desenvolupador a Folderly, he treballat en sistemes encastats a MICA ECO (C++ / ESP32), ensenyat programació a Algorithmics i guanyat premis en hackatons. M'agraden els projectes que promouen la sostenibilitat, l'eficiència i el bé social — sempre aprenent, sempre construint.",
      "skills-lang-label": "Llenguatges", "skills-lang-sort": "ordenats per nivell",
      "skills-cat-fw": "Frameworks i Llibreries", "skills-cat-cloud": "Cloud i IoT",
      "skills-cat-tools": "Eines i SO", "skills-cat-certs": "Certificacions",
      "exp-toolbar-count": "4 posicions", "exp-toolbar-sort": "Ordre: recent",
      "exp-folderly-role": "Col·laborador i Desenvolupador", "exp-folderly-company": "Folderly",
      "exp-folderly-period": "Setembre 2026 — Actualitat",
      "exp-folderly-b1": "Col·laboració en el desenvolupament mòbil multiplataforma amb <strong>React Native</strong> i <strong>Expo</strong> per a l'aplicació d'organització d'estudiants.",
      "exp-folderly-b2": "Implementació de sincronització offline-first amb <strong>PowerSync</strong> i <strong>Supabase</strong>, i automatització de builds.",
      "exp-algo-role": "Professor de Programació de Campament d'Estiu", "exp-algo-company": "Algorithmics Barcelona",
      "exp-algo-period": "Maig 2026 — Octubre 2026 · Barcelona",
      "exp-algo-b1": "Ensenyament de <strong>programació</strong>, pensament computacional i desenvolupament de videojocs a estudiants de 6 a 18 anys en grups dinàmics.",
      "exp-algo-b2": "Transformació de conceptes tècnics complexos (lògica, algoritmes) en lliçons atractives amb metodologies innovadores.",
      "exp-mica-role": "Becari d'Enginyeria", "exp-mica-company": "MICA ECO",
      "exp-mica-period": "Maig 2025 — Gener 2026 · Barcelona",
      "exp-mica-b1": "Desenvolupament de software encastat amb <strong>C++</strong> per a microcontroladors <strong>ESP32</strong> en el sistema de recirculació d'aigua Mica.",
      "exp-mica-b2": "Disseny d'arquitectura de sistema amb <strong>FreeRTOS</strong> i <strong>PlatformIO</strong> per a la gestió de tasques en temps real.",
      "exp-mica-b3": "Experiència pràctica amb <strong>Git / GitHub</strong> per a control de versions, seguiment d'issues i fluxos de treball col·laboratius.",
      "exp-sales-role": "Monitor de Lleure", "exp-sales-company": "CJS Som-hi Tots!",
      "exp-sales-period": "Juliol 2023 — Juny 2025 · Barcelona",
      "exp-sales-b1": "Planificació i dinamització d'activitats educatives i casals d'estiu per a infants.",
      "exp-sales-b2": "Gestió de grups d'infants, resolució de conflictes i comunicació amb les famílies.",
      "footer-built": "Fet amb vibes retro", "cv-link-label": "Descarregar CV",
      "proj-alvolant-card": "Preparació i navegació de serveis d’autobús amb GTFS, trànsit i actualitzacions resilients en temps real.",
      "proj-alvolant-desc": "Aplicació per a iPhone que permet preparar i seguir serveis d’autobús a la xarxa integrada de transport de Barcelona. Combina dades GTFS i de trànsit en directe, configuració de rutes i navegació resilient mitjançant Expo/React Native i un BFF FastAPI.",
      "proj-clawd-desc": "Dashboard per veure quant ús de Claude et queda en temps real.",
      "projects-more": "Més projectes",
      "project-details": "Detalls",
      "project-github": "GitHub ↗",
      "project-website": "Web ↗",
      "project-demo": "Obre la demo ↗",
      "project-media-image": "Imatge",
      "project-media-video": "Vídeo",
      "project-media-zoom": "Amplia la imatge",
      "project-media-previous": "Element anterior",
      "project-media-next": "Element següent",
      "proj-rodinguer-award": "🏆 Winner MLH — Rodi HackEPS 2026",
      "proj-rodinguer-watch": "Mira el render 3D",
      "proj-rodinguer-alt": "Rödinguer · Reconstrucció 3D del vehicle",
      "proj-rodinguer-card": "Inspecció de vehicles amb IA per a Rodi Motor Services, amb detecció de danys en 360°, reconstrucció 3D i certificats d’inspecció a Solana.",
      "proj-rodinguer-desc": "Projecte que vam desenvolupar en equip a la HackEPS 2026 per a Rodi Motor Services. Rödinguer llegeix els codis dels pneumàtics, detecta danys a la carrosseria a partir d’un vídeo de 360° i reconstrueix el vehicle en 3D amb Gaussian splatting. Vam guanyar el premi a la implementació de Solana. El projecte registra el hash de cada informe d’inspecció a la xarxa de proves de Solana.",
      "proj-multitarget-alt": "Inici, calendari i notes de MultiTarget al mòbil",
      "proj-multitarget-card": "Entregues, horari, previsió de notes i notificacions de Moodle i la secretaria, en una sola app. Desenvolupada amb Jordi Portabella.",
      "proj-multitarget-desc": "Assistent universitari que vaig desenvolupar amb Jordi Portabella i que ja es fa servir cada dia. L’app Flutter (iOS, Android i web) reuneix entregues, horaris, exàmens i notes de Moodle i de la secretaria. Calcula la previsió de cada assignatura segons l’esquema d’avaluació de la guia docent, et diu què et falta per aprovar i et deixa simular escenaris sense tocar les notes reals. Les notes i entregues noves arriben com a notificacions que obren la nota o la rúbrica exacta. Per darrere hi ha un backend Supabase autoallotjat, un servei de sincronització en Go amb limitador de peticions i circuit breaker per no saturar mai la universitat, un pont en Python amb un servidor MCP perquè Claude, ChatGPT o Aria llegeixin les teves assignatures, i un agent d’escriptori opcional en .NET.",
      "proj-aria-alt": "Pissarra interactiva d’Aria amb gràfics i codi",
      "proj-aria-card": "Tutora per veu que explica en una pissarra: gràfics, superfícies 3D, circuits, algorismes i codi que s’executen mentre parla.",
      "proj-aria-desc": "Una companya d’estudi amb qui parles. L’Aria escolta i respon en veu alta amb Gemini Live, mira la finestra que comparteixes i omple una pissarra amb una vintena de tipus de targeta interactiva: passos resolts, superfícies 3D, circuits que condueixen, algorismes sobre dades reals, protocols com a petites pel·lícules i una placa PIC18F4321 que executa el teu assemblador en un simulador. El mode Professora explica i comprova que ho segueixes; el mode Estudi et pregunta a tu. Entra amb MultiTarget, així que coneix les teves assignatures, apunts i calendari, i Claude o ChatGPT poden dibuixar a la mateixa pissarra a través de MCP. Beta privada, oberta als usuaris de MultiTarget.",
      "proj-aria-watch": "Mira l’Aria",
      "proj-aria-access": "Beta privada · usuaris de MultiTarget",
      "proj-nearhere-card": "El meu primer gran projecte, programat a mà des de zero: una app en Python i Flet que fa servir IA per trobar llocs sostenibles a prop teu.",
      "proj-nearhere-desc": "El meu primer gran projecte i la primera app que vaig programar a mà des de zero. Near Here és una app mòbil en Python i Flet que fa servir IA per ajudar-te a descobrir llocs sostenibles a prop. La vaig desenvolupar com a Treball de Recerca de Batxillerat (2024–2025).",
      "cert-english": "Anglès B2.2",
      "pc-open": "Obre el projecte de la pantalla", "pc-menu-file": "Fitxer", "pc-menu-edit": "Edita",
      "pc-menu-view": "Mostra", "pc-menu-special": "Especial", "pc-empty-trash": "Neteja la paperera",
      "pc-restart": "Reinicia", "pc-shutdown": "Apaga", "pc-trash": "Paperera",
      "pc-hello": "hola!", "pc-welcome": "Benvingut/da", "pc-loading": "carregant projectes...",
      "pc-cap-aria": "tutora de veu amb pissarra", "pc-cap-multitarget": "notes i avisos", "pc-cap-alvolant": "busos en temps real",
      "pc-cap-rodinguer": "cotxe 3D des d'un vídeo", "pc-cap-near-here": "llocs sostenibles a prop"
    }
  };

  let T = FALLBACK;

  function setLang(lang) {
    const t = T[lang] || T.en || {};
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) el.textContent = t[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (t[key] !== undefined) el.innerHTML = t[key];
    });
    document.querySelectorAll('[data-i18n-desc]').forEach(el => {
      const key = el.getAttribute('data-i18n-desc');
      if (t[key] !== undefined) el.setAttribute('data-modal-desc', t[key]);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      if (t[el.dataset.i18nAlt] !== undefined) el.alt = t[el.dataset.i18nAlt];
    });
    document.querySelectorAll('[data-modal-video-en]').forEach(card => {
      const videoEn = card.getAttribute('data-modal-video-en');
      const videoDefault = card.getAttribute('data-modal-video-default') || card.getAttribute('data-modal-video');
      if (!card.getAttribute('data-modal-video-default')) {
        card.setAttribute('data-modal-video-default', videoDefault);
      }
      const targetVideo = (lang === 'en' && videoEn) ? videoEn : card.getAttribute('data-modal-video-default');
      card.setAttribute('data-modal-video', targetVideo);
      
      const videoEl = card.querySelector('video.project-screenshot');
      if (videoEl && videoEl.getAttribute('src') !== targetVideo) {
        videoEl.src = targetVideo;
      }
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    // read by computer.js for the text it draws on the hero screen
    window.siteText = key => (T[lang] || T.en || {})[key];
    document.documentElement.setAttribute('lang', lang);
    try { localStorage.setItem('mt_lang', lang); } catch (_) {}
  }

  let _currentLang = 'en';
  try { _currentLang = localStorage.getItem('mt_lang') || 'en'; } catch (_) {}

  // Render immediately with fallback so the page is never blank
  setLang(_currentLang);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      _currentLang = btn.dataset.lang;
      setLang(_currentLang);
    });
  });

  // Fetch JSON to get all languages; re-applies current selection when done
  fetch('translations.json')
    .then(r => r.json())
    .then(data => { T = data; setLang(_currentLang); })
    .catch(() => {});

  // ── Navbar active link ───────────────────────────────────────
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const menubar  = document.getElementById('menubar');

  function setActive(id) {
    navLinks.forEach(a => {
      if (a.getAttribute('href') === '#' + id) {
        a.dataset.active = '';
      } else {
        delete a.dataset.active;
      }
    });
  }

  // Toggle compact class on scroll (optimized)
  let isScrolled = false;
  window.addEventListener('scroll', () => {
    const shouldBeScrolled = window.scrollY > 50;
    if (shouldBeScrolled !== isScrolled) {
      isScrolled = shouldBeScrolled;
      if (isScrolled) {
        menubar.classList.add('scrolled');
      } else {
        menubar.classList.remove('scrolled');
      }
    }
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { threshold: 0.35 });
    sections.forEach(s => obs.observe(s));
  }

  // ── Project modal ────────────────────────────────────────────
  (function () {
    const overlay   = document.getElementById('proj-modal');
    const closeBtn  = document.getElementById('modal-close');
    if (!overlay) return;
    let activeCard;

    const track = document.getElementById('modal-carr-track');
    const thumbnails = document.getElementById('modal-carr-thumbs');
    const controls = document.getElementById('modal-carr-controls');
    const previous = document.getElementById('modal-carr-prev');
    const next = document.getElementById('modal-carr-next');
    const placeholder = document.getElementById('modal-placeholder');

    function clearMedia() {
      track.querySelector('video')?.pause();
      track.replaceChildren();
    }

    function openGallery(card) {
      const d = card.dataset;
      const t = T[_currentLang] || T.en;
      const sources = value => (value || '').split(',').map(src => src.trim()).filter(Boolean);
      const media = [
        ...sources(d.modalVideo).map(src => ({ type: 'video', src })),
        ...sources(d.modalImgs || d.modalImg).map(src => ({ type: 'image', src })),
        ...sources(d.modalVideos).map(src => ({ type: 'video', src })),
        ...sources(d.modalYoutube).map(src => ({ type: 'youtube', src }))
      ];
      const cover = card.querySelector('img.project-screenshot');
      const poster = d.modalPoster || cover?.getAttribute('src');

      clearMedia();
      thumbnails.replaceChildren();
      placeholder.hidden = media.length > 0;
      controls.hidden = media.length < 2;
      if (!media.length) return;

      let current = 0;
      const buttons = media.length > 1 ? media.map(({ type, src }, index) => {
        const button = document.createElement('button');
        const label = type === 'image' ? t['project-media-image'] : t['project-media-video'];
        button.type = 'button';
        button.className = 'modal-carr-thumb';
        button.setAttribute('aria-label', `${label} ${index + 1} / ${media.length}`);
        button.title = button.getAttribute('aria-label');
        if (type === 'image' || poster) {
          const preview = new Image();
          preview.src = type === 'image' ? src : poster;
          preview.alt = '';
          preview.loading = 'lazy';
          button.appendChild(preview);
        }
        if (type !== 'image') {
          const play = document.createElement('span');
          play.textContent = '▶';
          play.setAttribute('aria-hidden', 'true');
          button.appendChild(play);
        }
        button.addEventListener('click', () => showSlide(index));
        thumbnails.appendChild(button);
        return button;
      }) : [];

      function showSlide(index) {
        current = (index + media.length) % media.length;
        const { type, src } = media[current];
        clearMedia();
        let element;
        if (type === 'video') {
          element = document.createElement('video');
          if (poster) element.poster = poster;
          element.controls = true;
          element.autoplay = true;
          element.muted = true;
          element.playsInline = true;
          element.src = src;
        } else if (type === 'youtube') {
          element = document.createElement('iframe');
          element.src = `https://www.youtube-nocookie.com/embed/${src}`;
          element.title = `${d.modalName} · ${t['project-media-video']}`;
          element.allow = 'encrypted-media; picture-in-picture; fullscreen';
          element.allowFullscreen = true;
        } else {
          const img = new Image();
          img.src = src;
          img.alt = src === cover?.getAttribute('src') && cover.alt
            ? cover.alt
            : `${d.modalName} · ${t['project-media-image']} ${current + 1}`;
          element = document.createElement('button');
          element.type = 'button';
          element.className = 'modal-image-zoom';
          element.setAttribute('aria-label', `${t['project-media-zoom']} · ${d.modalName}`);
          element.appendChild(img);
          element.addEventListener('click', () => {
            const lightbox = document.getElementById('lightbox-overlay');
            const fullImage = document.getElementById('lightbox-img');
            fullImage.src = src;
            fullImage.alt = img.alt;
            lightbox.inert = false;
            lightbox.classList.add('is-open');
            lightbox.removeAttribute('aria-hidden');
            document.getElementById('lightbox-close').focus();
          });
        }
        track.replaceChildren(element);
        buttons.forEach((button, i) => button.setAttribute('aria-current', String(i === current)));
        const active = buttons[current];
        if (active && (active.offsetLeft < thumbnails.scrollLeft ||
            active.offsetLeft + active.offsetWidth > thumbnails.scrollLeft + thumbnails.clientWidth)) {
          thumbnails.scrollLeft = active.offsetLeft - thumbnails.clientWidth / 2 + active.offsetWidth / 2;
        }
      }

      previous.setAttribute('aria-label', t['project-media-previous']);
      next.setAttribute('aria-label', t['project-media-next']);
      previous.onclick = () => showSlide(current - 1);
      next.onclick = () => showSlide(current + 1);
      showSlide(0);
    }

    function openModal(card) {
      activeCard = card;
      const d = card.dataset;
      document.getElementById('modal-title').textContent     = d.modalTitle   || '';
      document.getElementById('modal-name').textContent      = d.modalName    || '';
      document.getElementById('modal-desc').textContent      = d.modalDesc    || '';
      document.getElementById('modal-pip').textContent       = d.modalIcon    || '';
      document.getElementById('modal-pip-label').textContent = d.modalImgfile || '';

      const awardBar = document.getElementById('modal-award-bar');
      const award = d.modalAward || card.querySelector('.project-award-banner')?.textContent || '';
      awardBar.textContent = award;
      awardBar.classList.toggle('visible', Boolean(award));

      const tagsEl = document.getElementById('modal-tags');
      tagsEl.innerHTML = (d.modalTags || '').split(',').map(t =>
        `<span class="tag">${t.trim()}</span>`
      ).join('');

      const link = document.getElementById('modal-link');
      link.hidden = !d.modalLink;
      link.href        = d.modalLink      || '#';
      link.textContent = d.modalLinklabel
        ? '→ ' + d.modalLinklabel
        : card.querySelector('.project-link')?.textContent || '';

      const liLink = document.getElementById('modal-linkedin');
      if (d.modalLinkedin) {
        liLink.href = d.modalLinkedin;
        liLink.style.display = '';
      } else {
        liLink.style.display = 'none';
      }

      const devpost = card.querySelector('.project-devpost');
      const modalDevpost = document.getElementById('modal-devpost');
      modalDevpost.hidden = !devpost;
      if (devpost) modalDevpost.href = devpost.href;

      openGallery(card);

      overlay.classList.add('is-open');
      overlay.inert = false;
      overlay.removeAttribute('aria-hidden');
      closeBtn.focus();

      // Allow the browser's back button to dismiss the project.
      if (!window.history.state || !window.history.state.modalOpen) {
        window.history.pushState({ modalOpen: true }, '');
      }
    }

    function closeModalUI() {
      if (!overlay.classList.contains('is-open')) return;
      overlay.classList.remove('is-open');
      activeCard?.querySelector('.project-open')?.focus({ preventScroll: true });
      overlay.inert = true;
      overlay.setAttribute('aria-hidden', 'true');
      clearMedia();
    }

    function closeModal() {
      if (window.history.state && window.history.state.modalOpen) {
        window.history.back();
      } else {
        closeModalUI();
      }
    }

    window.addEventListener('popstate', (e) => {
      if (!e.state || !e.state.modalOpen) {
        closeModalUI();
      }
    });

    closeBtn?.addEventListener('click', closeModal);
    closeBtn?.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') closeModal(); });
    overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && overlay.classList.contains('is-open') &&
          !document.getElementById('lightbox-overlay')?.classList.contains('is-open')) closeModal();
    });

    // open on card click (not on link click)
    document.querySelectorAll('#projects .project-win').forEach(card => {
      card.addEventListener('click', e => {
        if (e.target.closest('a')) return;
        openModal(card);
      });
    });
  })();

  // ── ⌘ logo click → Snake ────────────────────────────────────
  document.getElementById('logo-cmd')?.addEventListener('click', (e) => {
    e.preventDefault();
    startSnakeGame();
  });

  // ── Interactive terminal ─────────────────────────────────────
  const terminal   = document.getElementById('terminal');
  const tInput     = document.getElementById('t-input');
  const tTyped     = document.getElementById('t-typed');
  const tOutput    = document.getElementById('terminal-output');
  const tHint      = document.getElementById('t-mobile-hint');

  if (!terminal || !tInput || !tTyped || !tOutput) return;

  const history = [];
  let historyIdx = -1;

  // SVG brand icons (used in `contact` command output)
  const ICON_MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4h20v16H2V4zm10 9L4 7v11h16V7l-8 6zM4 5l8 6 8-6H4z"/></svg>';
  const ICON_GH   = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1.1 1.9 2.9 1.4 3.6 1 0-.8.4-1.4.7-1.7-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.3v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/></svg>';
  const ICON_LI   = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0H5a5 5 0 0 0-5 5v14a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5V5a5 5 0 0 0-5-5zM8 19H5V8h3v11zM6.5 6.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4zM20 19h-3v-5.6c0-1.4-.5-2.3-1.7-2.3-1 0-1.5.6-1.7 1.3-.1.2-.1.6-.1.9V19h-3V8h3v1.3c.4-.6 1.1-1.5 2.8-1.5 2 0 3.6 1.3 3.6 4.2V19z"/></svg>';

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }

  function appendRaw(html, cls) {
    const el = document.createElement('span');
    el.className = cls || 't-out-line';
    el.innerHTML = html;
    tOutput.appendChild(el);
  }

  function appendLine(html) { appendRaw(html, 't-out-line'); }
  function appendArt(text)  { appendRaw(text, 't-mac-art'); }
  function appendBomb(text) { appendRaw(text, 't-bomb'); }
  function appendBlank()    { appendRaw('&nbsp;', 't-out-line'); }

  function scrollDown() {
    requestAnimationFrame(() => { terminal.scrollTop = terminal.scrollHeight; });
  }

  // ── Easter-egg ASCII art (classic Mac vibes) ─────────────────
  const HAPPY_MAC =
`    _______________
   |   ___________ |
   |  |           ||
   |  |  ◠     ◠  ||
   |  |     ⌣     ||
   |  |___________||
   |_______________|
        \\_______/
        Welcome to Macintosh.`;

  const SAD_MAC =
`    _______________
   |   ___________ |
   |  |           ||
   |  |  X     X  ||
   |  |     ⌒     ||
   |  |___________||
   |_______________|
        \\_______/
        System Failure.`;

  const BOMB =
`   ╔══════════════════════════╗
   ║                          ║
   ║   ●  Sorry, a system     ║
   ║      error occurred.     ║
   ║                          ║
   ║      ID = 02   Bomb      ║
   ║                          ║
   ║     ┌─────────────┐      ║
   ║     │   Restart   │      ║
   ║     └─────────────┘      ║
   ║                          ║
   ╚══════════════════════════╝`;

  const COFFEE =
`        (  )   (   )  )
         ) (   )  (  (
         ( )  (    ) )
        _____________
       <_____________> ___
       |             |/ _ \\
       |               | | |
       |               |_| |
    ___|             |\\___/
   /    \\___________/    \\
   \\_____________________/

   "It compiles. Time for coffee."`;

  const FLOPPY =
`    ┌──────────────────┐
    │ ████   ╔══════╗  │
    │        ║      ║  │
    │        ║      ║  │
    │        ║      ║  │
    │        ║ M T  ║  │
    │        ║ .dev ║  │
    │        ║      ║  │
    │        ╚══════╝  │
    └──────────────────┘
    saved to disk.`;

  const FORTUNES = [
    'Talk is cheap. Show me the code.   — Linus Torvalds',
    'Premature optimization is the root of all evil.  — Donald Knuth',
    'Walking on water and developing software from a specification are easy if both are frozen.  — Edward V. Berard',
    'There are only two hard things in CS: cache invalidation and naming things.  — Phil Karlton',
    'Programs must be written for people to read.  — Harold Abelson',
    'Simplicity is the ultimate sophistication.  — Leonardo da Vinci',
    'Make it work, make it right, make it fast.  — Kent Beck',
    'Design is not just what it looks like. Design is how it works.  — Steve Jobs',
    'The best way to predict the future is to invent it.  — Alan Kay',
    'Real artists ship.  — Steve Jobs'
  ];

  function matrixRain() {
    const chars = '01ABCDEF∆∇⌘□◇◆◈◉◐◑◒◓✦';
    for (let i = 0; i < 8; i++) {
      let line = '';
      for (let j = 0; j < 56; j++) {
        line += chars[Math.floor(Math.random() * chars.length)];
      }
      appendLine('<span class="t-comment">' + escapeHtml(line) + '</span>');
    }
    appendLine('wake up.');
  }

  function bootSequence() {
    [
      'Booting System 1.0...',
      'Checking memory... <span class="t-cmd">OK (128K)</span>',
      'Loading Finder... <span class="t-cmd">OK</span>',
      'Mounting disk... <span class="t-cmd">OK</span>',
      ' '
    ].forEach(l => appendLine(l));
    appendArt(HAPPY_MAC);
  }

  // ── Commands ─────────────────────────────────────────────────
  const commands = {
    'whoami': () => {
      appendLine('marc lumbreras — junior developer & cs student, barcelona.');
      appendLine('currently building things that matter.');
    },

    'ls': () => {
      appendLine('drwxr--  project_01/   portfolio_website');
      appendLine('drwxr--  project_02/   open_source_tool');
      appendLine('drwxr--  project_03/   saas_product');
    },

    'cat about.txt': () => {
      appendLine('name:     Marc Lumbreras');
      appendLine('role:     Junior Developer · CS Student');
      appendLine('stack:    Python, TypeScript, React, Playwright');
      appendLine('edu:      Computer Engineering, TecnoCampus');
      appendLine('status:   open to opportunities');
      appendLine('vibe:     clean code, good UX, ship fast');
    },

    'cat cv.pdf': () => {
      appendLine('Downloading CV...');
      const a = document.createElement('a');
      a.href = 'Marc%20Lumbreras%20Torregrosa%20-%20CV.pdf';
      a.download = 'Marc_Lumbreras_CV.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
    },

    'cv': () => {
      appendLine('Opening CV...');
      const a = document.createElement('a');
      a.href = 'Marc%20Lumbreras%20Torregrosa%20-%20CV.pdf';
      a.download = 'Marc_Lumbreras_CV.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
    },

    'contact': () => {
      appendLine('<a class="t-link" href="mailto:mtorregrosadev@gmail.com">' + ICON_MAIL + 'mtorregrosadev@gmail.com<span class="t-link-arrow">↗</span></a>');
      appendLine('<a class="t-link" href="https://github.com/mtorregrosadev" target="_blank" rel="noopener">' + ICON_GH + 'github.com/mtorregrosadev<span class="t-link-arrow">↗</span></a>');
      appendLine('<a class="t-link" href="https://linkedin.com/in/marclumbreras" target="_blank" rel="noopener">' + ICON_LI + 'linkedin.com/in/marclumbreras<span class="t-link-arrow">↗</span></a>');
    },

    'help': () => {
      appendLine('Available commands:');
      appendLine('  whoami         — who am I');
      appendLine('  ls             — list projects');
      appendLine('  cat about.txt  — read my bio');
      appendLine('  cat cv.pdf     — download my CV');
      appendLine('  cv             — download my CV');
      appendLine('  contact        — get my links');
      appendLine('  clear          — clear terminal');
      appendLine('  help           — show this list');
      appendLine('  sudo hire marc — (try it)');
      appendLine('<span class="t-comment">  // psst — there are easter eggs hidden around here.</span>');
    },

    'sudo hire marc': () => {
      appendLine('Permission granted.');
      appendLine('Redirecting to contact form...');
      setTimeout(() => {
        const target = document.getElementById('contact');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 600);
    },

    'clear': () => {
      tOutput.innerHTML = '';
    },

    // ── Easter eggs (classic Mac) ─────────────────────────────
    'happy':    () => appendArt(HAPPY_MAC),
    'happymac': () => appendArt(HAPPY_MAC),
    'sad':      () => appendArt(SAD_MAC),
    'sadmac':   () => appendArt(SAD_MAC),
    'bomb':     () => appendBomb(BOMB),
    'crash':    () => appendBomb(BOMB),
    'coffee':   () => appendArt(COFFEE),
    'save':     () => appendArt(FLOPPY),
    'boot':     () => bootSequence(),
    'reboot':   () => bootSequence(),
    'matrix':   () => matrixRain(),
    'fortune':  () => appendLine('<span class="t-comment">' + escapeHtml(FORTUNES[Math.floor(Math.random() * FORTUNES.length)]) + '</span>'),
    'snake':    () => { appendLine('booting snake.app...'); setTimeout(startSnakeGame, 250); },
    'play':     () => { appendLine('booting snake.app...'); setTimeout(startSnakeGame, 250); },
    'tux': () => {
      appendArt(
`     .--.          def marc():
    |o_o |            skills = ["Python","TS","C++","ESP32"]
    |:_/ |            certs  = ["IT Specialist - Python"]
   //   \\ \\           awards = ["TecnoCampus Hack","InterHack"]
  (|     | )          while True:
 /'\\_ _/'\\              learn(); build(); ship()
 \\___)=(___/`
      );
    },
    'linux':  () => commands['tux'](),
    'uname':  () => appendLine('Linux marc-portfolio 6.1.0-lasalle #1 SMP Barcelona, Spain GNU/Linux x86_64'),
    'uname -a': () => commands['uname'](),
    'hello':    () => appendLine('Hi there. Try `help` to see what I can do.'),
    'date':     () => appendLine(new Date().toString()),
    'konami':   () => appendLine('<span class="t-comment">↑ ↑ ↓ ↓ ← → ← → B A   ...try it.</span>'),
    'exit':   () => appendLine('there is no escape.'),
    'quit':   () => appendLine('there is no escape.'),
    ':q':     () => appendLine('this isn\'t vim, friend.'),
    ':wq':    () => appendLine('this isn\'t vim, friend.'),
    'cd':     () => appendLine('there\'s nowhere to go from here.'),
    'rm -rf /': () => {
      appendLine('nice try.');
      appendBomb(BOMB);
    },
    'sudo make me a sandwich':  () => appendLine('okay.'),
    'make me a sandwich':       () => appendLine('what? make it yourself.'),
    'echo':  () => appendLine(''),
    'pwd':   () => appendLine('/home/marc/portfolio'),
    'man':   () => appendLine('what manual page do you want?'),
    'open':  () => appendLine('usage: open <url>')
  };

  // ── Run a command ────────────────────────────────────────────
  function runCommand(raw) {
    const cmd = raw.trim();
    appendLine(
      '<span class="t-prompt">user@mtorregrosa:~$ </span>' +
      '<span class="t-cmd">' + escapeHtml(cmd) + '</span>'
    );

    if (cmd !== '') {
      history.push(cmd);
      historyIdx = history.length;
    }

    if (cmd === '') {
      // just a blank line
    } else {
      let key = cmd.toLowerCase();
      // aliases
      if (key === 'ls projects/' || key === 'ls projects') key = 'ls';
      if (key.startsWith('echo ')) {
        appendLine(escapeHtml(cmd.slice(5)));
      } else if (key.startsWith('open ')) {
        const url = cmd.slice(5).trim();
        appendLine('opening ' + escapeHtml(url) + ' ...');
        try { window.open(url, '_blank', 'noopener'); } catch (_) {}
      } else if (commands[key]) {
        commands[key]();
      } else {
        appendLine('command not found: ' + escapeHtml(cmd));
        appendLine("type 'help' to see available commands.");
      }
    }
    appendBlank();
    scrollDown();
  }

  // ── Input wiring (no offscreen input → no scroll jump) ──────
  function focusInput() {
    tInput.focus({ preventScroll: true });
    if (tHint) tHint.classList.add('is-hidden');
  }

  // CTA "Get in touch" link logic
  const ctaContact = document.querySelector('[data-i18n="hero-cta-contact"]');
  if (ctaContact) {
    ctaContact.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById('contact');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      // Small delay for scroll animation
      setTimeout(() => {
        tOutput.innerHTML = ''; // Always clear first
        runCommand('contact');
        focusInput();
      }, 650);
    });
  }

  terminal.addEventListener('mousedown', (e) => {
    if (e.target.closest && e.target.closest('a')) return;
    // don't hijack text selection
    const sel = window.getSelection && window.getSelection().toString();
    if (sel) return;
    // schedule focus AFTER the click so we don't fight the browser
    setTimeout(focusInput, 0);
  });

  tInput.addEventListener('input', () => {
    tTyped.textContent = tInput.value;
    scrollDown();
  });

  tInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(tInput.value);
      tInput.value = '';
      tTyped.textContent = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      historyIdx = Math.max(0, historyIdx - 1);
      tInput.value = history[historyIdx] || '';
      tTyped.textContent = tInput.value;
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (history.length === 0) return;
      historyIdx = Math.min(history.length, historyIdx + 1);
      tInput.value = history[historyIdx] || '';
      tTyped.textContent = tInput.value;
    } else if (e.key === 'l' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      tOutput.innerHTML = '';
    } else if (e.key === 'Tab') {
      e.preventDefault();
    }
  });

  // ── Konami code (↑↑↓↓←→←→BA) ────────────────────────────────
  const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let kIdx = 0;
  window.addEventListener('keydown', (e) => {
    const expected = KONAMI[kIdx];
    if (e.key.toLowerCase() === expected.toLowerCase()) {
      kIdx++;
      if (kIdx === KONAMI.length) {
        kIdx = 0;
        triggerKonami();
      }
    } else {
      kIdx = (e.key === KONAMI[0]) ? 1 : 0;
    }
  });

  function triggerKonami() {
    // clear any stray 'ba' the user might have typed into the input
    tInput.value = '';
    tTyped.textContent = '';
    appendLine('<span class="t-cmd">>>> CHEAT CODE ACCEPTED <<<</span>');
    appendLine('<span class="t-comment">launching snake.app...</span>');
    appendBlank();
    scrollDown();
    setTimeout(startSnakeGame, 350);
  }

  // ── Snake game (Konami / `snake` command) ───────────────────
  let gameActive = false;

  function startSnakeGame() {
    if (gameActive) return;
    gameActive = true;

    // High score from localStorage
    let high = 0;
    try { high = parseInt(localStorage.getItem('mt_snake_high') || '0', 10) || 0; } catch (_) {}

    const overlay = document.createElement('div');
    overlay.className = 'game-overlay';
    overlay.innerHTML = `
      <div class="game-window" role="dialog" aria-label="Snake game">
        <div class="title-bar">
          <div class="dots">
            <span class="dot red" data-action="quit" title="Close"></span>
            <span class="dot yellow"></span>
            <span class="dot green"></span>
          </div>
          <span class="title-text">snake.app</span>
        </div>
        <div class="game-body">
          <div class="game-hud">
            <span>SCORE: <b id="g-score">0</b></span>
            <span class="g-best">BEST: <b id="g-high">${high}</b></span>
          </div>
          <div class="game-stage">
            <canvas id="g-canvas" width="400" height="300"></canvas>
            <div class="game-screen" id="g-screen">
              <p class="g-screen-title">SNAKE</p>
              <p class="g-screen-sub">eat the apples. don't bite yourself.</p>
              <button class="game-btn primary" id="g-start" type="button">PRESS  ▶  START</button>
              <p class="g-screen-hint">← ↑ ↓ → to move · SPACE to pause · ESC to quit</p>
            </div>
          </div>
          <div class="game-buttons">
            <button class="game-btn" id="g-quit" type="button">Quit</button>
            <button class="game-btn primary" id="g-restart" type="button">New game</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const canvas = overlay.querySelector('#g-canvas');
    const ctx    = canvas.getContext('2d');
    const screen = overlay.querySelector('#g-screen');
    const scoreEl = overlay.querySelector('#g-score');
    const highEl  = overlay.querySelector('#g-high');

    const CELL = 20;
    const COLS = canvas.width  / CELL;   // 20
    const ROWS = canvas.height / CELL;   // 15
    const TICK_MS = 110;

    let snake, dir, nextDir, food, score, alive, paused, started, timer;

    function reset() {
      snake = [{x:8,y:7},{x:7,y:7},{x:6,y:7}];
      dir = 'right';
      nextDir = 'right';
      food = newFood();
      score = 0;
      alive = true;
      paused = false;
      started = false;
      scoreEl.textContent = '0';
      showScreen('SNAKE', 'eat the apples. don\'t bite yourself.', 'PRESS  ▶  START');
      draw();
    }

    function newFood() {
      let p;
      do {
        p = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) };
      } while (snake.some(s => s.x === p.x && s.y === p.y));
      return p;
    }

    function showScreen(title, sub, btnLabel, hideHint) {
      screen.style.display = 'flex';
      screen.innerHTML =
        `<p class="g-screen-title">${title}</p>` +
        (sub ? `<p class="g-screen-sub">${sub}</p>` : '') +
        (btnLabel ? `<button class="game-btn primary" id="g-start" type="button">${btnLabel}</button>` : '') +
        (hideHint ? '' : '<p class="g-screen-hint">← ↑ ↓ → / SWIPE to move<br>SPACE / TAP to pause</p>');
      const startBtn = screen.querySelector('#g-start');
      if (startBtn) startBtn.addEventListener('click', startTick);
    }

    function hideScreen() { screen.style.display = 'none'; }

    function startTick() {
      // if the previous game ended, reset state before resuming
      if (!alive) reset();
      hideScreen();
      started = true;
      alive = true;
      paused = false;
      clearInterval(timer);
      timer = setInterval(tick, TICK_MS);
    }

    function tick() {
      if (!alive || paused) return;
      dir = nextDir;
      const head = { x: snake[0].x, y: snake[0].y };
      if (dir === 'up')    head.y -= 1;
      if (dir === 'down')  head.y += 1;
      if (dir === 'left')  head.x -= 1;
      if (dir === 'right') head.x += 1;

      if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS ||
          snake.some(s => s.x === head.x && s.y === head.y)) {
        gameOver();
        return;
      }

      snake.unshift(head);
      if (head.x === food.x && head.y === food.y) {
        score += 1;
        scoreEl.textContent = score;
        food = newFood();
      } else {
        snake.pop();
      }
      draw();
    }

    function draw() {
      // background
      ctx.fillStyle = '#FAF7F0';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // dotted grid (subtle)
      ctx.fillStyle = 'rgba(20,41,29,0.08)';
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          ctx.fillRect(x * CELL + CELL/2 - 0.5, y * CELL + CELL/2 - 0.5, 1, 1);
        }
      }

      // food: little pixel apple (red square + dark stem)
      const fx = food.x * CELL, fy = food.y * CELL;
      ctx.fillStyle = '#CC3300';
      ctx.fillRect(fx + 4, fy + 6, 12, 12);
      ctx.fillRect(fx + 5, fy + 5, 10, 1);
      ctx.fillRect(fx + 5, fy + 18, 10, 1);
      ctx.fillStyle = '#14291D';
      ctx.fillRect(fx + 11, fy + 3, 2, 3); // stem
      ctx.fillStyle = '#5BAD72';
      ctx.fillRect(fx + 13, fy + 4, 3, 2); // leaf

      // snake
      snake.forEach((s, i) => {
        ctx.fillStyle = i === 0 ? '#14291D' : '#2F6B49';
        ctx.fillRect(s.x * CELL + 1, s.y * CELL + 1, CELL - 2, CELL - 2);
        if (i === 0) {
          // eyes
          ctx.fillStyle = '#FAF7F0';
          ctx.fillRect(s.x * CELL + 5,  s.y * CELL + 5, 3, 3);
          ctx.fillRect(s.x * CELL + 12, s.y * CELL + 5, 3, 3);
        }
      });

      // border
      ctx.strokeStyle = '#14291D';
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, canvas.width - 2, canvas.height - 2);
    }

    function gameOver() {
      alive = false;
      clearInterval(timer);
      if (score > high) {
        high = score;
        highEl.textContent = high;
        try { localStorage.setItem('mt_snake_high', String(high)); } catch (_) {}
        showScreen('NEW HIGH SCORE', 'score: ' + score, 'PRESS  ▶  PLAY AGAIN');
      } else {
        showScreen('GAME OVER', 'score: ' + score + ' · best: ' + high, 'PRESS  ▶  PLAY AGAIN');
      }
    }

    function close() {
      clearInterval(timer);
      document.removeEventListener('keydown', onKey, true);
      overlay.removeEventListener('click', onOverlayClick);
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
      overlay.remove();
      gameActive = false;
      focusInput();
    }

    function onKey(e) {
      // capture-phase: stops the terminal from seeing these keys
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault(); e.stopPropagation();
        if (!started) { startTick(); return; }
        if (!alive)   { reset(); startTick(); return; }
        paused = !paused;
        if (paused) showScreen('PAUSED', null, 'RESUME');
        else        hideScreen();
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault(); e.stopPropagation();
        if (!started || !alive) { reset(); startTick(); }
        return;
      }
      const k = e.key;
      if (k === 'ArrowUp'    && dir !== 'down')  { nextDir = 'up';    e.preventDefault(); e.stopPropagation(); }
      if (k === 'ArrowDown'  && dir !== 'up')    { nextDir = 'down';  e.preventDefault(); e.stopPropagation(); }
      if (k === 'ArrowLeft'  && dir !== 'right') { nextDir = 'left';  e.preventDefault(); e.stopPropagation(); }
      if (k === 'ArrowRight' && dir !== 'left')  { nextDir = 'right'; e.preventDefault(); e.stopPropagation(); }
    }

    // ── Touch Controls (Swipe) ──────────────────────────────────
    let touchStartX = 0;
    let touchStartY = 0;

    function onTouchStart(e) {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }

    function onTouchMove(e) {
      // Prevent scrolling the page while swiping on the canvas
      e.preventDefault();
    }

    function onTouchEnd(e) {
      if (!started || !alive) return;
      
      const touchEndX = e.changedTouches[0].screenX;
      const touchEndY = e.changedTouches[0].screenY;
      const dx = touchEndX - touchStartX;
      const dy = touchEndY - touchStartY;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);

      // Threshold to distinguish swipe from tap
      if (Math.max(absDx, absDy) > 30) {
        if (absDx > absDy) {
          // Horizontal swipe
          if (dx > 0 && dir !== 'left')  nextDir = 'right';
          if (dx < 0 && dir !== 'right') nextDir = 'left';
        } else {
          // Vertical swipe
          if (dy > 0 && dir !== 'up')   nextDir = 'down';
          if (dy < 0 && dir !== 'down') nextDir = 'up';
        }
      } else {
        // Tap to pause/resume
        paused = !paused;
        if (paused) showScreen('PAUSED', null, 'RESUME', true); // hide hints on pause screen
        else        hideScreen();
      }
    }

    function onOverlayClick(e) {
      const action = e.target.getAttribute && e.target.getAttribute('data-action');
      if (action === 'quit') return close();
      if (e.target.id === 'g-quit') return close();
      if (e.target.id === 'g-restart') { reset(); startTick(); return; }
      // click outside the window closes
      if (e.target === overlay) close();
    }

    document.addEventListener('keydown', onKey, true);
    overlay.addEventListener('click', onOverlayClick);
    
    // Attach touch listeners to canvas
    canvas.addEventListener('touchstart', onTouchStart, { passive: false });
    canvas.addEventListener('touchmove', onTouchMove, { passive: false });
    canvas.addEventListener('touchend', onTouchEnd);


    reset();
  }

  // ── Lightbox Logic ───────────────────────────────────────────
  (function() {
    const overlay = document.getElementById('lightbox-overlay');
    const closeBtn = document.getElementById('lightbox-close');
    
    if (!overlay || !closeBtn) return;

    function closeLightbox() {
      overlay.classList.remove('is-open');
      document.querySelector('#modal-carr-track .modal-image-zoom')?.focus({ preventScroll: true });
      overlay.inert = true;
      overlay.setAttribute('aria-hidden', 'true');
    }

    closeBtn.addEventListener('click', closeLightbox);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeLightbox();
    });
  })();

  // ── Card videos: play only while on screen ───────────────────
  // They load nothing until seen, pause when scrolled away and stay on their
  // poster for anyone who prefers reduced motion.
  (function () {
    const videos = document.querySelectorAll('video[data-autoplay]');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!videos.length || !('IntersectionObserver' in window)) {
      if (!still.matches) videos.forEach(v => { v.preload = 'auto'; v.play().catch(() => {}); });
      return;
    }
    const play = v => { if (!still.matches && v.dataset.visible === '1') v.play().catch(() => {}); };
    const obs = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        target.dataset.visible = isIntersecting ? '1' : '';
        if (isIntersecting) play(target); else target.pause();
      });
    }, { threshold: 0.25 });
    videos.forEach(v => {
      // A new source (AlVolant's video changes with the language) resumes if the card is in view.
      v.addEventListener('emptied', () => play(v));
      obs.observe(v);
    });
    still.addEventListener?.('change', () => videos.forEach(v => (still.matches ? v.pause() : play(v))));
  })();
})();
