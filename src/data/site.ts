import type { SitePhoto } from "@/components/site/Photo";

/* ---------- languages and pages ---------- */
export const langs = ["en", "ar", "es", "fr"] as const;
export type Lang = (typeof langs)[number];
export type T = Record<Lang, string>;
export const langNames: T = { en: "English", es: "Español", fr: "Français", ar: "العربية" };
export const dir = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");
export const person = {
  first: { en: "Islam", es: "Islam", fr: "Islam", ar: "إسلام" },
  last: { en: "Hamdan", es: "Hamdan", fr: "Hamdan", ar: "حمدان" },
  full: { en: "Islam Hamdan", es: "Islam Hamdan", fr: "Islam Hamdan", ar: "إسلام حمدان" },
};

export const slugs = ["home", "experience", "environment", "projects", "education"] as const;
export type PageId = (typeof slugs)[number];

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
/** English lives at the root, the other languages under /es/, /fr/ and /ar/. */
export const route = (lang: Lang, page: PageId) => `/${lang === "en" ? "" : `${lang}/`}${page === "home" ? "" : `${page}/`}`;
export const href = (lang: Lang, page: PageId) => base + route(lang, page);
export const allPaths = () => langs.flatMap((l) => slugs.map((p) => route(l, p).split("/").filter(Boolean)));
export function locate(path: string[] = []): { lang: Lang; page: PageId } {
  const lang = langs.find((l) => l === path[0]) ?? "en";
  const page = slugs.find((s) => s === path[path.length - 1]) ?? "home";
  return { lang, page };
}

export const pages: Record<PageId, { nav: T; title: T; intro: T }> = {
  home: {
    nav: { en: "Home", es: "Inicio", fr: "Accueil", ar: "الرئيسية" },
    title: { en: "Islam Hamdan, Environmental Project Officer", es: "Islam Hamdan, responsable de proyectos ambientales", fr: "Islam Hamdan, chargé de projets environnementaux", ar: "إسلام حمدان، مسؤول مشاريع بيئية" },
    intro: {
      en: "Islam Hamdan is Project Officer for Gharsa at Rehla for Sustainable Development in Tripoli, Libya, and founder of Manarah.",
      es: "Islam Hamdan es responsable del proyecto Gharsa en Rehla for Sustainable Development, en Trípoli (Libia), y fundador de Manarah.",
      fr: "Islam Hamdan est chargé du projet Gharsa chez Rehla for Sustainable Development à Tripoli, en Libye, et fondateur de Manarah.",
      ar: "إسلام حمدان مسؤول مشروع غرسة في مؤسسة رحلة للتنمية المستدامة بطرابلس، ليبيا، ومؤسس منصة منارة.",
    },
  },
  environment: {
    nav: { en: "Gharsa", es: "Gharsa", fr: "Gharsa", ar: "غرسة" },
    title: { en: "Gharsa: planting trees across Libya", es: "Gharsa: plantar árboles en toda Libia", fr: "Gharsa : planter des arbres dans toute la Libye", ar: "غرسة: نزرع الأشجار في أنحاء ليبيا" },
    intro: {
      en: "Gharsa is the tree-planting project of Rehla for Sustainable Development. I joined as a volunteer and now run it as project officer.",
      es: "Gharsa es el proyecto de plantación de árboles de Rehla for Sustainable Development. Entré como voluntario y hoy soy su responsable.",
      fr: "Gharsa est le projet de plantation d'arbres de Rehla for Sustainable Development. J'y suis entré comme bénévole et j'en suis aujourd'hui le chargé de projet.",
      ar: "غرسة هو مشروع التشجير في مؤسسة رحلة للتنمية المستدامة. بدأت فيه متطوعاً، وأديره اليوم بصفتي مسؤول المشروع.",
    },
  },
  projects: {
    nav: { en: "Side projects", es: "Otros proyectos", fr: "Autres projets", ar: "مشاريع جانبية" },
    title: { en: "Some side projects", es: "Algunos proyectos paralelos", fr: "Quelques projets parallèles", ar: "بعض المشاريع الجانبية" },
    intro: {
      en: "Three digital tools I build next to my field work. All three are online.",
      es: "Tres herramientas digitales que desarrollo junto a mi trabajo de campo. Las tres están en línea.",
      fr: "Trois outils numériques que je développe en parallèle du travail de terrain. Tous les trois sont en ligne.",
      ar: "ثلاث أدوات رقمية أبنيها إلى جانب عملي الميداني، وكلها متاحة على الإنترنت.",
    },
  },
  experience: {
    nav: { en: "Experience", es: "Experiencia", fr: "Expérience", ar: "الخبرة" },
    title: { en: "Work experience", es: "Experiencia profesional", fr: "Expérience professionnelle", ar: "الخبرة المهنية" },
    intro: {
      en: "I run Gharsa's fieldwork in Libya. Before that, I supervised more than 60 volunteers in its first season. I also bring more than eight years of professional documentation.",
      es: "Dirijo el trabajo de campo de Gharsa en Libia. Antes supervisé a más de 60 voluntarios en su primera temporada. También aporto más de ocho años de documentación profesional.",
      fr: "Je dirige le travail de terrain de Gharsa en Libye. Avant cela, j'ai encadré plus de 60 bénévoles pendant sa première saison. J'apporte aussi plus de huit ans de documentation professionnelle.",
      ar: "أدير العمل الميداني لمشروع غرسة في ليبيا. وقبل ذلك أشرفت على أكثر من 60 متطوعاً في موسمه الأول. ولديّ أيضاً أكثر من ثماني سنوات في التوثيق المهني.",
    },
  },
  education: {
    nav: { en: "Education", es: "Formación", fr: "Formation", ar: "التعليم" },
    title: { en: "Education and training", es: "Estudios y formación", fr: "Études et formation", ar: "التعليم والتدريب" },
    intro: {
      en: "Marine science at the University of Tripoli, and the courses that support my work.",
      es: "Ciencias marinas en la Universidad de Trípoli y los cursos que respaldan mi trabajo.",
      fr: "Sciences de la mer à l'Université de Tripoli, et les formations qui appuient mon travail.",
      ar: "دراستي لعلوم البحار في جامعة طرابلس، والدورات التي تدعم عملي.",
    },
  },
};

export const links = {
  email: "islamhamdan51@gmail.com",
  linkedin: "https://www.linkedin.com/in/islam-hamdan/",
  whatsapp: "https://wa.me/218914061363",
  gharsa: "https://gharsa.ly/",
  cv: "/cv/Islam_Hamdan_CV.pdf",
};

/**
 * Visit and click counts, by Umami (no cookies, no personal data).
 * Paste the website ID from umami.is between the quotes to turn it on. The ID is public, not a password.
 */
export const analytics = { websiteId: "", domains: "islam-hamdan.vercel.app,islamhamdan51-ops.github.io" };

export const ui = {
  skip: { en: "Skip to content", es: "Ir al contenido", fr: "Aller au contenu", ar: "انتقل إلى المحتوى" },
  menu: { en: "Menu", es: "Menú", fr: "Menu", ar: "القائمة" },
  close: { en: "Close", es: "Cerrar", fr: "Fermer", ar: "إغلاق" },
  language: { en: "Language", es: "Idioma", fr: "Langue", ar: "اللغة" },
  cv: { en: "Download CV", es: "Descargar CV (en inglés)", fr: "Télécharger le CV (en anglais)", ar: "تحميل السيرة الذاتية (بالإنجليزية)" },
  visit: { en: "Visit the site", es: "Visitar el sitio", fr: "Visiter le site", ar: "زيارة الموقع" },
  prev: { en: "Previous", es: "Anterior", fr: "Précédente", ar: "السابق" },
  next: { en: "Next", es: "Siguiente", fr: "Suivante", ar: "التالي" },
  nextPage: { en: "Next page", es: "Página siguiente", fr: "Page suivante", ar: "الصفحة التالية" },
  onPage: { en: "On this page", es: "En esta página", fr: "Sur cette page", ar: "في هذه الصفحة" },
  counted: { en: "This site counts visits and clicks without cookies.", es: "Este sitio cuenta visitas y clics sin usar cookies.", fr: "Ce site compte les visites et les clics sans cookies.", ar: "يحصي هذا الموقع الزيارات والنقرات دون ملفات تعريف ارتباط." },
  photo: { en: "Photo from the field", es: "Foto sobre el terreno", fr: "Photo de terrain", ar: "صورة من الميدان" },
};

/* ---------- home ---------- */
export const home = {
  lead: {
    en: "I run environmental projects on the ground and build digital tools that make people's work easier.",
    es: "Dirijo proyectos ambientales sobre el terreno y creo herramientas digitales que facilitan el trabajo de la gente.",
    fr: "Je mène des projets environnementaux sur le terrain et je crée des outils numériques qui facilitent le travail des gens.",
    ar: "أدير مشاريع بيئية على أرض الواقع، وأبني أدوات رقمية تسهّل على الناس عملهم.",
  },
  role: { en: "Project Officer, Gharsa", es: "Responsable de proyecto, Gharsa", fr: "Chargé de projet, Gharsa", ar: "مسؤول مشروع غرسة" },
  place: {
    en: "Rehla for Sustainable Development, Tripoli, Libya",
    es: "Rehla for Sustainable Development, Trípoli, Libia",
    fr: "Rehla for Sustainable Development, Tripoli, Libye",
    ar: "مؤسسة رحلة للتنمية المستدامة، طرابلس، ليبيا",
  },
  cta: { en: "See my work", es: "Ver mi trabajo", fr: "Voir mon travail", ar: "شاهد عملي" },
  portrait: { en: "Islam Hamdan in a navy suit", es: "Islam Hamdan con traje azul marino", fr: "Islam Hamdan en costume bleu marine", ar: "إسلام حمدان ببدلة كحلية" },
  proofTitle: { en: "Gharsa in figures", es: "Gharsa en cifras", fr: "Gharsa en chiffres", ar: "غرسة بالأرقام" },
  proof: [
    { n: 9020, label: { en: "seedlings planted over two seasons", es: "plantones plantados en dos temporadas", fr: "plants mis en terre en deux saisons", ar: "شتلة زُرعت في موسمين" } },
    { n: 11, label: { en: "municipalities in season one", es: "municipios en la primera temporada", fr: "municipalités pendant la première saison", ar: "بلدية في الموسم الأول" } },
    { n: 60, plus: true, label: { en: "volunteers supervised in season one", es: "voluntarios supervisados en la primera temporada", fr: "bénévoles encadrés pendant la première saison", ar: "متطوعاً أشرفت عليهم في الموسم الأول" } },
    { n: 1508, label: { en: "students in season one", es: "estudiantes en la primera temporada", fr: "élèves pendant la première saison", ar: "من الطلاب والطالبات في الموسم الأول" } },
  ] as { n: number; plus?: boolean; label: T }[],
  mission: {
    text: {
      en: "I planned and led one mission to four communities in Libya's far southwest. Our team of 17 planted 4,417 seedlings in season two.",
      es: "Planifiqué y dirigí una sola misión a cuatro comunidades del extremo suroeste de Libia. Nuestro equipo de 17 personas plantó 4.417 plantones en la segunda temporada.",
      fr: "J'ai planifié et dirigé une seule mission vers quatre communautés de l'extrême sud-ouest de la Libye. Notre équipe de 17 personnes a mis en terre 4 417 plants pendant la deuxième saison.",
      ar: "خططت لمهمة واحدة إلى أربع مناطق في أقصى الجنوب الغربي الليبي، وقدتها ميدانياً. زرع فريقنا المكوّن من 17 فرداً 4,417 شتلة ضمن الموسم الثاني.",
    },
    link: { en: "Read the case study", es: "Leer el caso", fr: "Lire l'étude de cas", ar: "اقرأ قصة المهمة" },
  },
  educationDoor: {
    en: "Marine science at the University of Tripoli, including my current research on two sea bream species.",
    es: "Ciencias marinas en la Universidad de Trípoli, incluida mi investigación actual sobre dos especies de espáridos.",
    fr: "Sciences de la mer à l'Université de Tripoli, dont ma recherche actuelle sur deux espèces de sparidés.",
    ar: "علوم البحار في جامعة طرابلس، ومنها بحثي الحالي عن نوعين من أسماك عائلة Sparidae.",
  },
  doTitle: { en: "What I do", es: "Qué hago", fr: "Ce que je fais", ar: "ماذا أعمل" },
  does: [
    {
      photo: "ghat-lead",
      alt: { en: "Islam Hamdan directing volunteers during an awareness day in Ghat, with students seated behind them", es: "Islam Hamdan da indicaciones a los voluntarios durante una jornada educativa en Ghat, con estudiantes sentados detrás", fr: "Islam Hamdan donne des consignes aux bénévoles lors d'une journée de sensibilisation à Ghat, des élèves assis derrière eux", ar: "إسلام حمدان يوجّه المتطوعين في يوم توعوي بمدينة غات، والطلاب جالسون خلفهم" },
      title: { en: "I lead teams in the field", es: "Dirijo equipos sobre el terreno", fr: "Je dirige des équipes sur le terrain", ar: "أقود الفرق في الميدان" },
      text: { en: "I supervised more than 60 volunteers in Gharsa's first season and led its official mission to southern Libya.", es: "Supervisé a más de 60 voluntarios en la primera temporada de Gharsa y dirigí su misión oficial al sur de Libia.", fr: "J'ai encadré plus de 60 bénévoles pendant la première saison de Gharsa et dirigé sa mission officielle dans le sud de la Libye.", ar: "أشرفت على أكثر من 60 متطوعاً في الموسم الأول من غرسة، وقدت مهمته الرسمية إلى جنوب ليبيا." },
    },
    {
      photo: "office",
      alt: { en: "Islam Hamdan in a meeting with two officials at Al-Barkat municipality", es: "Islam Hamdan reunido con dos responsables en el municipio de Al-Barkat", fr: "Islam Hamdan en réunion avec deux responsables à la municipalité d'Al-Barkat", ar: "إسلام حمدان في اجتماع مع مسؤولَين في بلدية البركت" },
      title: { en: "I coordinate with institutions", es: "Coordino con las instituciones", fr: "Je coordonne avec les institutions", ar: "أنسّق مع المؤسسات" },
      text: { en: "Municipalities, schools and partners: I agree the plan with them before the team arrives. Here, at Al-Barkat municipality.", es: "Municipios, escuelas y socios: acuerdo el plan con ellos antes de que llegue el equipo. Aquí, en el municipio de Al-Barkat.", fr: "Municipalités, écoles et partenaires : je fixe le plan avec eux avant l'arrivée de l'équipe. Ici, à la municipalité d'Al-Barkat.", ar: "أتفق مع البلديات والمدارس والشركاء على الخطة قبل وصول الفريق. الصورة من بلدية البركت." },
    },
    {
      photo: "register",
      alt: { en: "Islam Hamdan and a colleague checking notes together at a desert planting site", es: "Islam Hamdan y un compañero revisan notas en una zona de plantación en el desierto", fr: "Islam Hamdan et un collègue vérifient des notes sur un site de plantation dans le désert", ar: "إسلام حمدان وزميله يراجعان الملاحظات في موقع زراعة صحراوي" },
      title: { en: "I document the results", es: "Documento los resultados", fr: "Je documente les résultats", ar: "أوثّق النتائج" },
      text: { en: "More than eight years of professional writing and documentation stand behind every record and report.", es: "Más de ocho años de redacción y documentación profesional respaldan cada registro y cada informe.", fr: "Plus de huit ans de rédaction et de documentation professionnelles se trouvent derrière chaque registre et chaque rapport.", ar: "وراء كل سجل وتقرير أكثر من ثماني سنوات من الكتابة والتوثيق المهني." },
    },
  ] as { photo: SitePhoto; alt: T; title: T; text: T }[],
  exploreTitle: { en: "Where to go next", es: "Por dónde seguir", fr: "Où aller ensuite", ar: "تصفّح الموقع" },
};

/* ---------- Gharsa ---------- */
export const gharsa = {
  season: {
    id: "results",
    title: { en: "Results so far", es: "Resultados hasta ahora", fr: "Résultats à ce jour", ar: "النتائج حتى الآن" },
    text: {
      en: "Every mark below is a seedling we planted, and each one has its own QR code. There are 9,020 of them.",
      es: "Cada marca de abajo es un plantón que hemos plantado, y cada uno tiene su propio código QR. Son 9.020.",
      fr: "Chaque marque ci-dessous est un plant que nous avons mis en terre, et chacun a son propre code QR. Il y en a 9 020.",
      ar: "كل علامة أدناه شتلة زرعناها، ولكل شتلة رمز QR خاص بها. عددها 9,020 شتلة.",
    },
  },
  link: { en: "Gharsa website", es: "Sitio web de Gharsa", fr: "Site de Gharsa", ar: "موقع غرسة" },
  /** Confirmed 1 January 2027: season one 4,589 + season two 4,431 so far. Update count, secondSeason.n, its date and season.text together. */
  count: 9020,
  countLabel: { en: "seedlings planted, each with its own QR code", es: "plantones plantados, cada uno con su código QR", fr: "plants mis en terre, chacun avec son code QR", ar: "شتلة مزروعة، لكل منها رمز QR خاص" },
  secondSeason: {
    title: { en: "Season two, still under way", es: "Segunda temporada, en curso", fr: "Deuxième saison, en cours", ar: "الموسم الثاني، ما زال مستمراً" },
    n: 4431,
    label: { en: "seedlings planted so far, as of 1 January 2027", es: "plantones plantados hasta ahora, a 1 de enero de 2027", fr: "plants mis en terre à ce jour, au 1er janvier 2027", ar: "شتلة زُرعت حتى 1 يناير 2027" },
  },
  firstSeason: { en: "Season one", es: "Primera temporada", fr: "Première saison", ar: "الموسم الأول" },
  stats: [
    { n: 4589, plus: false, label: { en: "trees planted", es: "árboles plantados", fr: "arbres plantés", ar: "شجرة مزروعة" } },
    { n: 11, plus: false, label: { en: "Libyan municipalities", es: "municipios libios", fr: "municipalités libyennes", ar: "بلدية ليبية" } },
    { n: 1508, plus: false, label: { en: "students in awareness sessions", es: "estudiantes en sesiones de sensibilización", fr: "élèves aux séances de sensibilisation", ar: "من الطلاب والطالبات في جلسات التوعية" } },
    { n: 60, plus: true, label: { en: "volunteers I supervised", es: "voluntarios a mi cargo", fr: "bénévoles que j'ai encadrés", ar: "متطوعاً أشرفت عليهم" } },
    { n: 100, plus: true, label: { en: "verified volunteer hours", es: "horas de voluntariado verificadas", fr: "heures de bénévolat vérifiées", ar: "ساعة تطوعية معتمدة" } },
  ],
  south: {
    id: "southern-mission",
    title: { en: "Gharsa's southern mission", es: "La misión de Gharsa al sur", fr: "La mission de Gharsa dans le sud", ar: "مهمة غرسة في الجنوب" },
    meta: { en: "26 November to 7 December 2026 · Al-Awaynat, Tahala, Al-Barkat, Ghat", es: "Del 26 de noviembre al 7 de diciembre de 2026 · Al-Awaynat, Tahala, Al-Barkat, Ghat", fr: "Du 26 novembre au 7 décembre 2026 · Al-Awaynat, Tahala, Al-Barkat, Ghat", ar: "من 26 نوفمبر إلى 7 ديسمبر 2026 · العوينات، تهالة، البركت، غات" },
    photo: { en: "Islam at the planting site near the dunes of Ghat", es: "Islam en la zona de plantación junto a las dunas de Ghat", fr: "Islam sur le site de plantation près des dunes de Ghat", ar: "إسلام في موقع الزراعة قرب كثبان غات" },
    facts: [
      { n: 4417, label: { en: "seedlings, season two", es: "plantones, segunda temporada", fr: "plants, deuxième saison", ar: "شتلة، الموسم الثاني" } },
      { n: 4, label: { en: "communities", es: "comunidades", fr: "communautés", ar: "مناطق" } },
      { n: 17, label: { en: "people in the team", es: "personas en el equipo", fr: "personnes dans l'équipe", ar: "فرداً في الفريق" } },
    ],
    why: { title: { en: "Why these four communities", es: "Por qué estas cuatro comunidades", fr: "Pourquoi ces quatre communautés", ar: "لماذا هذه المناطق الأربع" }, text: { en: "They form a belt along the road south, and their people are closely connected. Working in one and passing by the others would have felt like exclusion, so I planned a single mission that included all four.", es: "Forman un cinturón a lo largo de la carretera hacia el sur, y sus habitantes están muy unidos. Trabajar en una y pasar de largo ante las demás se habría sentido como una exclusión, así que planifiqué una sola misión que incluía a las cuatro.", fr: "Elles forment une ceinture le long de la route du sud, et leurs habitants sont très liés. Travailler dans une seule et passer devant les autres aurait été ressenti comme une exclusion. J'ai donc planifié une mission unique qui les incluait toutes les quatre.", ar: "تشكّل هذه المناطق حزاماً على طريق الجنوب، وأهلها تربطهم صلات وثيقة. لو عملنا في واحدة ومررنا بالأخريات دون توقف، لشعر أهلها بالإقصاء. لذلك خططت لمهمة واحدة تشمل المناطق الأربع." } },
    role: { title: { en: "My role", es: "Mi papel", fr: "Mon rôle", ar: "دوري" }, text: { en: "I chose the locations, made a solo scouting trip from 6 to 11 November, then led the team in the field.", es: "Elegí los lugares, hice solo un viaje de reconocimiento del 6 al 11 de noviembre y después dirigí al equipo sobre el terreno.", fr: "J'ai choisi les lieux, effectué seul un voyage de repérage du 6 au 11 novembre, puis dirigé l'équipe sur le terrain.", ar: "اخترت المواقع، وذهبت وحدي في رحلة استطلاع من 6 إلى 11 نوفمبر، ثم قدت الفريق في الميدان." } },
    decision: { title: { en: "The decision that kept us working", es: "La decisión que nos permitió seguir trabajando", fr: "La décision qui nous a permis de continuer", ar: "القرار الذي أبقى العمل مستمراً" }, text: { en: "Ghat told us its planting sites were not ready. Instead of waiting, I confirmed that the next town had finished its preparations, moved the team there, and returned to Ghat afterwards.", es: "Ghat nos avisó de que sus zonas de plantación no estaban listas. En lugar de esperar, confirmé que la siguiente localidad había terminado sus preparativos, trasladé allí al equipo y volví a Ghat después.", fr: "Ghat nous a annoncé que ses sites de plantation n'étaient pas prêts. Au lieu d'attendre, j'ai vérifié que la ville suivante avait terminé ses préparatifs, j'y ai déplacé l'équipe, puis je suis revenu à Ghat.", ar: "أبلغتنا غات أن مواقع الزراعة فيها لم تجهز بعد. لم أنتظر، بل تأكدت من أن البلدة التالية أنهت استعداداتها، ونقلت الفريق إليها، ثم عدت إلى غات لاحقاً." } },
    planted: { title: { en: "What we planted", es: "Qué plantamos", fr: "Ce que nous avons planté", ar: "ماذا زرعنا" }, text: { en: "We matched species to the soil and favoured native ones. Sidr was the most common, a tree whose blossom also feeds honeybees. Each seedling carries its own QR card.", es: "Elegimos las especies según el suelo y dimos preferencia a las autóctonas. La más común fue el sidr, un árbol cuya flor también alimenta a las abejas. Cada plantón lleva su propia tarjeta QR.", fr: "Nous avons choisi les espèces selon le sol, en privilégiant les espèces locales. Le sidr était le plus courant, un arbre dont les fleurs nourrissent aussi les abeilles. Chaque plant porte sa propre carte QR.", ar: "اخترنا الأنواع بما يناسب التربة، وقدّمنا الأنواع المحلية. كان السدر أكثرها، وهو شجر يتغذى النحل على أزهاره أيضاً. وتحمل كل شتلة بطاقة QR خاصة بها." }, photo: { en: "Islam Hamdan and two local men planting a seedling in Ghat", es: "Islam Hamdan y dos vecinos plantan un plantón en Ghat", fr: "Islam Hamdan et deux habitants mettent un plant en terre à Ghat", ar: "إسلام حمدان مع رجلين من أهل غات يزرعون شتلة" } },
    results: {
      title: { en: "Results", es: "Resultados", fr: "Résultats", ar: "النتائج" },
      caption: { en: "Seedlings planted in each community, southern mission, season two", es: "Plantones plantados en cada comunidad, misión al sur, segunda temporada", fr: "Plants mis en terre dans chaque communauté, mission dans le sud, deuxième saison", ar: "الشتلات المزروعة في كل منطقة، مهمة الجنوب، الموسم الثاني" },
      rows: [
        { place: { en: "Ghat", es: "Ghat", fr: "Ghat", ar: "غات" }, n: 2557 },
        { place: { en: "Tahala", es: "Tahala", fr: "Tahala", ar: "تهالة" }, n: 841 },
        { place: { en: "Al-Barkat", es: "Al-Barkat", fr: "Al-Barkat", ar: "البركت" }, n: 636 },
        { place: { en: "Al-Awaynat", es: "Al-Awaynat", fr: "Al-Awaynat", ar: "العوينات" }, n: 383 },
      ],
    },
    next: { title: { en: "What happens next", es: "Qué viene ahora", fr: "Et maintenant", ar: "ما الخطوة التالية" }, text: { en: "Seedlings are checked every month to measure survival.", es: "Los plantones se revisan cada mes para medir su supervivencia.", fr: "Les plants sont contrôlés chaque mois pour mesurer leur survie.", ar: "نتابع الشتلات كل شهر لقياس نسبة بقائها." } },
    stops: [
      { photo: "wall", place: { en: "Al-Awaynat", es: "Al-Awaynat", fr: "Al-Awaynat", ar: "العوينات" }, text: { en: "The wall reads “Al-Awaynat brings all Libyans together”.", es: "En el muro se lee: «Al-Awaynat une a todos los libios».", fr: "Sur le mur : « Al-Awaynat réunit tous les Libyens ».", ar: "على الجدار عبارة: «العوينات تجمع كل الليبيين»." } },
      { photo: "falcon", place: { en: "Tahala", es: "Tahala", fr: "Tahala", ar: "تهالة" }, text: { en: "A pause with a local falcon between two rounds of planting.", es: "Una pausa con un halcón local entre dos rondas de plantación.", fr: "Une pause avec un faucon local entre deux séries de plantations.", ar: "استراحة مع صقر من المنطقة بين جولتَي زراعة." } },
      { photo: "barkat-planting", place: { en: "Al-Barkat", es: "Al-Barkat", fr: "Al-Barkat", ar: "البركت" }, text: { en: "Planting beside the town's water tower.", es: "Plantación junto al depósito de agua del pueblo.", fr: "Plantation près du château d'eau de la ville.", ar: "الزراعة بجوار خزان مياه البلدة." } },
      { photo: "circle", place: { en: "Ghat", es: "Ghat", fr: "Ghat", ar: "غات" }, text: { en: "Environmental awareness circles with school students.", es: "Círculos de sensibilización ambiental con estudiantes.", fr: "Des cercles de sensibilisation à l'environnement avec des élèves.", ar: "حلقات توعية بيئية مع طلاب المدارس." } },
    ] as { photo: SitePhoto; place: T; text: T }[],
  },
  field: { id: "in-the-field", title: { en: "In the field", es: "Sobre el terreno", fr: "Sur le terrain", ar: "من الميدان" } },
};

/* ---------- side projects ---------- */
export const projectLabels = { problem: { en: "The problem", es: "El problema", fr: "Le problème", ar: "المشكلة" }, role: { en: "My role", es: "Mi papel", fr: "Mon rôle", ar: "دوري" }, does: { en: "What it does", es: "Qué hace", fr: "Ce qu'il fait", ar: "ماذا تقدّم" } };
export const projects: { id: string; photo: SitePhoto; url: string; mark: string; name: T; text: T; problem: T; role: T; points: T[] }[] = [
  {
    id: "manarah",
    photo: "app-manarah",
    url: "https://halaqa-system.vercel.app/ar",
    mark: "#0b9b63",
    name: { en: "Manarah", es: "Manarah", fr: "Manarah", ar: "منارة" },
    text: { en: "A platform that runs Quran study circles in place of paper registers.", es: "Una plataforma que gestiona círculos de estudio del Corán en lugar de registros en papel.", fr: "Une plateforme qui gère les cercles d'étude du Coran à la place des registres papier.", ar: "منصة تدير حلقات تحفيظ القرآن الكريم بدلاً من السجلات الورقية." },
    problem: { en: "Teachers call names and add up marks by hand. Paper registers get damaged, and parents hear about progress late.", es: "Los maestros pasan lista y suman las notas a mano. Los registros en papel se estropean y las familias conocen tarde los avances.", fr: "Les enseignants font l'appel et calculent les notes à la main. Les registres papier s'abîment et les parents sont informés tard des progrès.", ar: "ينادي المعلم الأسماء ويجمع الدرجات يدوياً، وتتلف السجلات الورقية، ولا يعرف أولياء الأمور مستوى أبنائهم إلا متأخراً." },
    role: { en: "Founder and product lead. I did the field research, designed the product and launched it.", es: "Fundador y responsable de producto. Hice la investigación de campo, diseñé el producto y lo lancé.", fr: "Fondateur et responsable produit. J'ai mené l'étude de terrain, conçu le produit et assuré son lancement.", ar: "المؤسس وقائد المنتج. أجريت البحث الميداني، وصممت المنتج، وأطلقته." },
    points: [
      { en: "Records attendance by scanning each student's card with a phone", es: "Registra la asistencia escaneando con el teléfono la tarjeta de cada alumno", fr: "Enregistre la présence en scannant la carte de chaque élève avec un téléphone", ar: "تسجّل الحضور بمسح بطاقة كل طالب بالهاتف" },
      { en: "Tracks recitation, mistakes and marks", es: "Sigue la recitación, los errores y las notas", fr: "Suit la récitation, les erreurs et les notes", ar: "تتابع التسميع والأخطاء والدرجات" },
      { en: "Gives parents and students their own view", es: "Ofrece una vista propia a familias y alumnos", fr: "Donne aux parents et aux élèves leur propre espace", ar: "تخصّص واجهة لأولياء الأمور وأخرى للطلاب" },
      { en: "Shows an honour board on the mosque screen", es: "Muestra un cuadro de honor en la pantalla de la mezquita", fr: "Affiche un tableau d'honneur sur l'écran de la mosquée", ar: "تعرض لوحة شرف على شاشة المسجد" },
    ],
  },
  {
    id: "spark",
    photo: "app-spark",
    url: "https://spark-gamma-beige.vercel.app",
    mark: "#1466c9",
    name: { en: "SPARK", es: "SPARK", fr: "SPARK", ar: "شرارة" },
    text: { en: "A planner for group sessions, from ice-breakers to children's activities.", es: "Un planificador de sesiones de grupo, desde dinámicas para romper el hielo hasta actividades infantiles.", fr: "Un outil pour préparer des séances de groupe, des brise-glaces aux activités pour enfants.", ar: "أداة لتصميم الجلسات الجماعية، من كسر الجليد إلى أنشطة الأطفال." },
    problem: { en: "Whoever leads a group often has little time to prepare, and a session can lose its energy halfway.", es: "Quien dirige un grupo suele tener poco tiempo para prepararse, y una sesión puede perder energía a la mitad.", fr: "La personne qui anime un groupe a souvent peu de temps pour se préparer, et une séance peut perdre son énergie en cours de route.", ar: "كثيراً ما يضيق وقت التحضير على من يقود مجموعة، وقد تفقد الجلسة طاقتها في منتصفها." },
    role: { en: "Concept and development.", es: "Concepto y desarrollo.", fr: "Conception et développement.", ar: "الفكرة والتطوير." },
    points: [
      { en: "Turns one sentence about the group and the time into a timed plan", es: "Convierte una frase sobre el grupo y el tiempo en un plan con horarios", fr: "Transforme une phrase sur le groupe et la durée en un plan minuté", ar: "تحوّل جملة واحدة عن المجموعة والوقت إلى خطة موزّعة بالدقائق" },
      { en: "Offers a quick rescue activity when energy drops", es: "Propone una actividad rápida cuando baja la energía", fr: "Propose une activité de secours quand l'énergie retombe", ar: "تقترح نشاطاً سريعاً ينقذ الجلسة حين تهبط الطاقة" },
      { en: "Includes activities that need no phones", es: "Incluye actividades que no necesitan teléfonos", fr: "Comprend des activités sans téléphone", ar: "تضم أنشطة لا تحتاج إلى هواتف" },
      { en: "Needs no accounts for participants", es: "No pide cuentas a los participantes", fr: "Ne demande aucun compte aux participants", ar: "لا تطلب من المشاركين إنشاء حسابات" },
    ],
  },
  {
    id: "athar",
    photo: "app-athar",
    url: "https://a-th-r-athar.vercel.app",
    mark: "#d98a1f",
    name: { en: "Athar", es: "Athar", fr: "Athar", ar: "أثر" },
    text: { en: "An audio and photo archive for Gharsa's songs and volunteers.", es: "Un archivo sonoro y fotográfico de las canciones y los voluntarios de Gharsa.", fr: "Une archive sonore et photographique des chants et des bénévoles de Gharsa.", ar: "أرشيف صوتي ومصوّر لأناشيد غرسة ومتطوعيها." },
    problem: { en: "Volunteers needed one place to hear the songs, learn the words and find photos of their work.", es: "Los voluntarios necesitaban un solo lugar para escuchar las canciones, aprender la letra y encontrar fotos de su trabajo.", fr: "Les bénévoles avaient besoin d'un seul endroit pour écouter les chants, apprendre les paroles et retrouver les photos de leur travail.", ar: "احتاج المتطوعون إلى مكان واحد يسمعون فيه الأناشيد، ويحفظون كلماتها، ويجدون صور عملهم." },
    role: { en: "Concept and development.", es: "Concepto y desarrollo.", fr: "Conception et développement.", ar: "الفكرة والتطوير." },
    points: [
      { en: "Plays the four songs of the Gharsa album", es: "Reproduce las cuatro canciones del álbum de Gharsa", fr: "Diffuse les quatre chants de l'album de Gharsa", ar: "تشغّل الأناشيد الأربعة في ألبوم غرسة" },
      { en: "Shows lyrics to learn by heart", es: "Muestra las letras para aprenderlas de memoria", fr: "Affiche les paroles à apprendre par cœur", ar: "تعرض الكلمات للحفظ" },
      { en: "Lets volunteers download each track", es: "Permite a los voluntarios descargar cada canción", fr: "Permet aux bénévoles de télécharger chaque titre", ar: "تتيح للمتطوعين تحميل كل نشيد" },
      { en: "Keeps a gallery of field photos", es: "Conserva una galería de fotos de campo", fr: "Conserve une galerie de photos de terrain", ar: "تحفظ معرضاً للصور الميدانية" },
    ],
  },
];

/* ---------- experience ---------- */
/** points: outcomes and responsibilities, most telling first */
type Job = { when: T; role: T; org: T; points: T[]; gharsa?: boolean; photo?: "award" | "youthDay" | "youth-leaders"; caption?: T };
export const jobs: { id: string; title: T; items: Job[] }[] = [
  {
    id: "projects-and-field",
    title: { en: "Projects and field", es: "Proyectos y terreno", fr: "Projets et terrain", ar: "المشاريع والعمل الميداني" },
    items: [
      {
        when: { en: "July 2026 to now", es: "Julio de 2026 hasta hoy", fr: "Juillet 2026 à aujourd'hui", ar: "يوليو 2026 حتى الآن" },
        role: { en: "Project Officer, Gharsa", es: "Responsable de proyecto, Gharsa", fr: "Chargé de projet, Gharsa", ar: "مسؤول مشروع غرسة" },
        org: { en: "Rehla for Sustainable Development", es: "Rehla for Sustainable Development", fr: "Rehla for Sustainable Development", ar: "مؤسسة رحلة للتنمية المستدامة" },
        points: [
          { en: "Led the southern mission in season two: 4,417 seedlings in four communities with a team of 17", es: "Dirigí la misión al sur en la segunda temporada: 4.417 plantones en cuatro comunidades con un equipo de 17 personas", fr: "Direction de la mission dans le sud pendant la deuxième saison : 4 417 plants dans quatre communautés avec une équipe de 17 personnes", ar: "قدت مهمة الجنوب في الموسم الثاني: 4,417 شتلة في أربع مناطق مع فريق من 17 فرداً" },
          { en: "Plan the fieldwork and coordinate with municipalities, partners and volunteers", es: "Planifico el trabajo de campo y coordino con municipios, socios y voluntarios", fr: "Planification du travail de terrain et coordination avec les municipalités, les partenaires et les bénévoles", ar: "أخطط للعمل الميداني، وأنسّق مع البلديات والشركاء والمتطوعين" },
          { en: "Write the project's reports", es: "Redacto los informes del proyecto", fr: "Rédaction des rapports du projet", ar: "أعدّ تقارير المشروع" },
        ],
        gharsa: true,
        photo: "youthDay",
      },
      {
        when: { en: "November 2025 to July 2026", es: "Noviembre de 2025 a julio de 2026", fr: "Novembre 2025 à juillet 2026", ar: "نوفمبر 2025 حتى يوليو 2026" },
        role: { en: "Team supervisor and volunteer, Gharsa", es: "Supervisor de equipo y voluntario, Gharsa", fr: "Superviseur d'équipe et bénévole, Gharsa", ar: "مشرف فريق ومتطوع، غرسة" },
        org: { en: "Rehla for Sustainable Development", es: "Rehla for Sustainable Development", fr: "Rehla for Sustainable Development", ar: "مؤسسة رحلة للتنمية المستدامة" },
        points: [
          { en: "Supervised more than 60 volunteers in season one", es: "Supervisé a más de 60 voluntarios en la primera temporada", fr: "Encadrement de plus de 60 bénévoles pendant la première saison", ar: "أشرفت على أكثر من 60 متطوعاً في الموسم الأول" },
          { en: "Season one result: 4,589 trees in 11 municipalities, and awareness sessions for 1,508 students", es: "Resultado de la primera temporada: 4.589 árboles en 11 municipios y sesiones de sensibilización para 1.508 estudiantes", fr: "Résultat de la première saison : 4 589 arbres dans 11 municipalités et des séances de sensibilisation pour 1 508 élèves", ar: "نتيجة الموسم الأول: 4,589 شجرة في 11 بلدية، وجلسات توعية حضرها 1,508 من الطلاب والطالبات" },
          { en: "Completed more than 100 verified volunteer hours", es: "Completé más de 100 horas de voluntariado verificadas", fr: "Plus de 100 heures de bénévolat vérifiées", ar: "أتممت أكثر من 100 ساعة تطوعية معتمدة" },
        ],
        photo: "award",
        caption: { en: "Outstanding Volunteer Award, first place", es: "Premio al Voluntario Destacado, primer puesto", fr: "Prix du bénévole exceptionnel, première place", ar: "جائزة المتطوع المتميز، المركز الأول" },
      },
    ],
  },
  {
    id: "community",
    title: { en: "Community", es: "Comunidad", fr: "Engagement citoyen", ar: "العمل المجتمعي" },
    items: [
      {
        when: { en: "2026", es: "2026", fr: "2026", ar: "2026" },
        role: { en: "Youth representative, Al-Mansoura", es: "Representante juvenil, Al-Mansoura", fr: "Représentant de la jeunesse, Al-Mansoura", ar: "ممثل شباب محلة المنصورة" },
        org: { en: "Local Youth Council, Tripoli Center Municipality", es: "Consejo Local de la Juventud, municipio de Trípoli Centro", fr: "Conseil local de la jeunesse, municipalité de Tripoli-Centre", ar: "المجلس المحلي للشباب، بلدية طرابلس المركز" },
        points: [
          { en: "Represented the district at the Local Leadership Youth Camp", es: "Representé al distrito en el campamento juvenil de liderazgo local", fr: "Représentation du quartier au camp de jeunes sur le leadership local", ar: "مثّلت المحلة في مخيم القيادات المحلية للشباب" },
        ],
        photo: "youth-leaders",
        caption: { en: "On stage at the closing ceremony for youth leaders, Tripoli Center", es: "En el escenario, en la ceremonia de clausura para líderes juveniles, Trípoli Centro", fr: "Sur scène, à la cérémonie de clôture des jeunes leaders, Tripoli-Centre", ar: "على المسرح في حفل ختام القيادات الشبابية، بلدية طرابلس المركز" },
      },
    ],
  },
  {
    id: "writing",
    title: { en: "Writing and documentation", es: "Redacción y documentación", fr: "Rédaction et documentation", ar: "الكتابة والتوثيق" },
    items: [
      {
        when: { en: "October 2023 to now", es: "Octubre de 2023 hasta hoy", fr: "Octobre 2023 à aujourd'hui", ar: "أكتوبر 2023 حتى الآن" },
        role: { en: "Freelance documentation and project coordinator", es: "Coordinador independiente de documentación y proyectos", fr: "Coordinateur indépendant de documentation et de projets", ar: "منسق مشاريع وأخصائي توثيق مستقل" },
        org: { en: "Self-employed", es: "Por cuenta propia", fr: "À mon compte", ar: "عمل حر" },
        points: [
          { en: "Manage each project from scoping to delivery", es: "Gestiono cada proyecto desde la definición hasta la entrega", fr: "Gestion de chaque projet, du cadrage à la livraison", ar: "أدير كل مشروع من تحديد المتطلبات إلى التسليم" },
          { en: "Write reports and documents for academic, administrative and professional clients", es: "Redacto informes y documentos para clientes académicos, administrativos y profesionales", fr: "Rédaction de rapports et de documents pour des clients universitaires, administratifs et professionnels", ar: "أكتب التقارير والوثائق لعملاء أكاديميين وإداريين ومهنيين" },
        ],
      },
      {
        when: { en: "2015 to September 2023", es: "2015 a septiembre de 2023", fr: "2015 à septembre 2023", ar: "2015 حتى سبتمبر 2023" },
        role: { en: "Writing and documentation specialist", es: "Especialista en redacción y documentación", fr: "Spécialiste en rédaction et documentation", ar: "أخصائي كتابة وتوثيق" },
        org: { en: "Awraq Center, Alam Al-Tasweer, Friends Center, Al-Bidaya", es: "Awraq Center, Alam Al-Tasweer, Friends Center, Al-Bidaya", fr: "Awraq Center, Alam Al-Tasweer, Friends Center, Al-Bidaya", ar: "مركز أوراق، عالم التصوير، مركز الأصدقاء، البداية" },
        points: [
          { en: "Wrote reports and institutional documents for four organisations", es: "Redacté informes y documentos institucionales para cuatro organizaciones", fr: "Rédaction de rapports et de documents institutionnels pour quatre organisations", ar: "كتبت التقارير والوثائق المؤسسية لأربع جهات" },
        ],
      },
    ],
  },
];

export const gharsaLink: T = { en: "See Gharsa's results and the southern mission", es: "Ver los resultados de Gharsa y la misión al sur", fr: "Voir les résultats de Gharsa et la mission dans le sud", ar: "اطّلع على نتائج غرسة ومهمة الجنوب" };
export const speaking: T = {
  en: "Islam Hamdan giving a talk at Rehla for Sustainable Development",
  es: "Islam Hamdan durante una charla en Rehla for Sustainable Development",
  fr: "Islam Hamdan lors d'une intervention chez Rehla for Sustainable Development",
  ar: "إسلام حمدان يقدّم كلمة في مؤسسة رحلة للتنمية المستدامة",
};

/* ---------- education ---------- */
/** *Asterisks* mark species names: set in italics, never translated. */
export const research = {
  title: { en: "Current research", es: "Investigación actual", fr: "Recherche actuelle", ar: "البحث الحالي" },
  text: { en: "My master's thesis compares the reproductive cycles of two sea bream species, *Pagellus erythrinus* and *Diplodus vulgaris* (family Sparidae), off the coast of Tripoli.", es: "Mi tesis de máster compara los ciclos reproductivos de dos especies de espáridos, *Pagellus erythrinus* y *Diplodus vulgaris* (familia Sparidae), frente a la costa de Trípoli.", fr: "Mon mémoire de master compare les cycles de reproduction de deux espèces de sparidés, *Pagellus erythrinus* et *Diplodus vulgaris* (famille des Sparidae), au large de Tripoli.", ar: "تقارن رسالتي للماجستير بين دورتي التكاثر لنوعين من الأسماك قبالة ساحل طرابلس، هما *Pagellus erythrinus* و*Diplodus vulgaris* من عائلة Sparidae." },
  status: { en: "In progress, University of Tripoli", es: "En curso, Universidad de Trípoli", fr: "En cours, Université de Tripoli", ar: "قيد الإنجاز، جامعة طرابلس" },
};
export const study: { id: string; title: T; rows: { when: T; what: T; note?: T }[] }[] = [
  {
    id: "degrees",
    title: { en: "Degrees", es: "Estudios universitarios", fr: "Diplômes", ar: "الشهادات الجامعية" },
    rows: [
      { when: { en: "March 2025 to now", es: "Marzo de 2025 hasta hoy", fr: "Mars 2025 à aujourd'hui", ar: "مارس 2025 حتى الآن" }, what: { en: "MSc in marine science", es: "Máster en ciencias marinas", fr: "Master en sciences de la mer", ar: "ماجستير في علوم البحار" }, note: { en: "University of Tripoli, in progress", es: "Universidad de Trípoli, en curso", fr: "Université de Tripoli, en cours", ar: "جامعة طرابلس، قيد الدراسة" } },
      {
        when: { en: "November 2024", es: "Noviembre de 2024", fr: "Novembre 2024", ar: "نوفمبر 2024" },
        what: { en: "BSc in zoology, marine science track", es: "Grado en zoología, especialidad en ciencias marinas", fr: "Licence en zoologie, parcours sciences de la mer", ar: "بكالوريوس في علم الحيوان، مسار علوم البحار" },
        note: { en: "University of Tripoli. Final project: the diversity of marine species in local fish markets as an indicator of fish stocks.", es: "Universidad de Trípoli. Proyecto final: la diversidad de especies marinas en los mercados locales como indicador de las poblaciones de peces.", fr: "Université de Tripoli. Projet de fin d'études : la diversité des espèces marines sur les marchés locaux comme indicateur des stocks de poissons.", ar: "جامعة طرابلس. مشروع التخرج: تنوع الأنواع البحرية في أسواق السمك المحلية مؤشراً على حالة المخزون السمكي." },
      },
    ],
  },
  {
    id: "training",
    title: { en: "Training", es: "Cursos", fr: "Formations", ar: "الدورات التدريبية" },
    rows: [
      { when: { en: "February 2026", es: "Febrero de 2026", fr: "Février 2026", ar: "فبراير 2026" }, what: { en: "Leadership skills in the work environment", es: "Habilidades de liderazgo en el entorno laboral", fr: "Compétences de leadership en milieu professionnel", ar: "مهارات القيادة في بيئة العمل" } },
      { when: { en: "February 2026", es: "Febrero de 2026", fr: "Février 2026", ar: "فبراير 2026" }, what: { en: "Risk management and debate skills", es: "Gestión de riesgos y habilidades de debate", fr: "Gestion des risques et techniques de débat", ar: "إدارة المخاطر ومهارات المناظرة" } },
      { when: { en: "January 2026", es: "Enero de 2026", fr: "Janvier 2026", ar: "يناير 2026" }, what: { en: "Critical thinking and problem solving", es: "Pensamiento crítico y resolución de problemas", fr: "Pensée critique et résolution de problèmes", ar: "التفكير النقدي وحل المشكلات" } },
      { when: { en: "January 2026", es: "Enero de 2026", fr: "Janvier 2026", ar: "يناير 2026" }, what: { en: "3ZERO programme, zero carbon and sustainability", es: "Programa 3ZERO, carbono cero y sostenibilidad", fr: "Programme 3ZERO, zéro carbone et durabilité", ar: "برنامج 3ZERO للحياد الكربوني والاستدامة" } },
      { when: { en: "November 2025", es: "Noviembre de 2025", fr: "Novembre 2025", ar: "نوفمبر 2025" }, what: { en: "Radiation protection and measurement", es: "Protección radiológica y medición de la radiación", fr: "Radioprotection et mesure des rayonnements", ar: "الوقاية من الإشعاع والقياسات الإشعاعية" } },
    ],
  },
  {
    id: "languages",
    title: { en: "Languages", es: "Idiomas", fr: "Langues", ar: "اللغات" },
    rows: [
      { when: { en: "Native", es: "Lengua materna", fr: "Langue maternelle", ar: "اللغة الأم" }, what: { en: "Arabic", es: "Árabe", fr: "Arabe", ar: "العربية" } },
      { when: { en: "Professional working level", es: "Nivel profesional", fr: "Niveau professionnel", ar: "مستوى مهني" }, what: { en: "English", es: "Inglés", fr: "Anglais", ar: "الإنجليزية" } },
      { when: { en: "Elementary", es: "Nivel básico", fr: "Niveau élémentaire", ar: "مستوى أساسي" }, what: { en: "French", es: "Francés", fr: "Français", ar: "الفرنسية" } },
    ],
  },
];
export const certificate: T = {
  en: "Receiving the certificate for the critical thinking and problem-solving training",
  es: "Entrega del certificado del curso de pensamiento crítico y resolución de problemas",
  fr: "Remise du certificat de la formation à la pensée critique et à la résolution de problèmes",
  ar: "استلام شهادة دورة التفكير النقدي وحل المشكلات",
};

export const contact = {
  title: { en: "Contact", es: "Contacto", fr: "Contact", ar: "تواصل معي" },
  body: { en: "For environmental projects, partnerships or digital work.", es: "Para proyectos ambientales, alianzas o trabajo digital.", fr: "Pour des projets environnementaux, des partenariats ou des travaux numériques.", ar: "للمشاريع البيئية أو الشراكات أو الأعمال الرقمية." },
  linkedin: { en: "LinkedIn", es: "LinkedIn", fr: "LinkedIn", ar: "لينكدإن" },
  whatsapp: { en: "WhatsApp", es: "WhatsApp", fr: "WhatsApp", ar: "واتساب" },
  email: { en: "Email", es: "Correo", fr: "E-mail", ar: "البريد الإلكتروني" },
};

/** Thousands separator per language: 4,589 / 4.589 / 4 589. Arabic uses 4,589, as in Libya. */
export const num = (n: number, lang: Lang) => String(n).replace(/\B(?=(\d{3})+$)/g, { en: ",", es: ".", fr: "\u202f", ar: "," }[lang]);
