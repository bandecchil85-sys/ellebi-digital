// Products Data
const products = [
    {
        id: 1,
        name: "Planner Annuale 2026",
        description: "Organizza tutto il tuo anno con questo planner completo. Include obiettivi, tracciamento mensile e settimanale.",
        price: 9.90,
        emoji: "📅",
        category: "planner",
        formats: ["PDF", "Excel", "Notion"],
        features: [
            "12 schede mensili con obiettivi",
            "52 schede settimanali dettagliate",
            "Tracker abitudini e wellness",
            "Pagine per note e riflessioni",
            "Versione stampabile A4 e A5",
            "Link a video tutorial"
        ],
        preview: "📅",
        paypalLink: "https://paypal.me/bandecchiluca/PlannerAnnuale2026",
        stripeLink: ""
    },
    {
        id: 2,
        name: "Calendario Mensile Minimal",
        description: "Design minimalista per chi ama la pulizia visiva. Perfetto per uffici moderni e ambienti creativi.",
        price: 5.90,
        emoji: "🗓️",
        category: "mensile",
        formats: ["PDF"],
        features: [
            "Design minimalista elegante",
            "12 mesi completo",
            "Spazi ampi per annotazioni",
            "Versioni colore e bianco/nero",
            "Compatible con tablet"
        ],
        preview: "🗓️",
        paypalLink: "https://paypal.me/bandecchiluca/CalendarioMinimal",
        stripeLink: ""
    },
    {
        id: 3,
        name: "Notion Life Dashboard",
        description: "Dashboard completa per Notion con tracciamento obiettivi, habit tracker e journal digitale.",
        price: 14.90,
        emoji: "✨",
        category: "notion",
        formats: ["Notion Template"],
        features: [
            "Template Notion completo",
            "Dashboard interattiva",
            "Habit tracker avanzato",
            "Goal setting mensile",
            "Journal integrato",
            "Aggiornamenti inclusi"
        ],
        preview: "✨",
        paypalLink: "https://paypal.me/bandecchiluca/NotionDashboard",
        stripeLink: ""
    },
    {
        id: 4,
        name: "Weekly Planner Pro",
        description: "Il planner settimanale più venduto. Organizza la tua settimana con focus su produttività e benessere.",
        price: 7.90,
        emoji: "📆",
        category: "settimanale",
        formats: ["PDF", "GoodNotes"],
        features: [
            "Vista settimanale dettagliata",
            "Sezione priorità giornaliere",
            "Tracker pasti e idratazione",
            "Spazi per gratitudine",
            "Compatible con app di annotazione"
        ],
        preview: "📆",
        paypalLink: "https://paypal.me/bandecchiluca/WeeklyPlannerPro",
        stripeLink: ""
    },
    {
        id: 5,
        name: "Business Planner 2026",
        description: "Progettato per imprenditori e freelancers. Gestione progetti, clienti e finanze in un unico tool.",
        price: 19.90,
        emoji: "💼",
        category: "planner",
        formats: ["PDF", "Excel", "Notion"],
        features: [
            "Gestione progetti e deadline",
            "Tracciamento clienti",
            "Dashboard finanziaria",
            "Obiettivi di business",
            "Template email e contratti",
            "Accesso area riservata"
        ],
        preview: "💼",
        paypalLink: "https://paypal.me/bandecchiluca/BusinessPlanner",
        stripeLink: ""
    },
    {
        id: 6,
        name: "Calendario Famiglia",
        description: "Organizza la vita di tutta la famiglia! Spazi per ogni membro, attività scolastiche e eventi.",
        price: 8.90,
        emoji: "👨‍👩‍👧‍👦",
        category: "mensile",
        formats: ["PDF", "Excel"],
        features: [
            "Spazi per 5 membri famiglia",
            "Colori diversi per ognuno",
            "Sezione spese mensili",
            "Lista della spesa settimanale",
            "Note per emergenze"
        ],
        preview: "👨‍👩‍👧‍👦",
        paypalLink: "https://paypal.me/bandecchiluca/CalendarioFamiglia",
        stripeLink: ""
    },
    {
        id: 7,
        name: "Student Success Planner",
        description: "Perfetto per studenti universitari e scolastici. Organizza esami, progetti e studio.",
        price: 6.90,
        emoji: "📚",
        category: "planner",
        formats: ["PDF", "GoodNotes"],
        features: [
            "Planner esami e scadenze",
            "Schedule studio settimanale",
            "Appunti e riassunti",
            "Tracker voti e medie",
            "Sezione obiettivi accademici"
        ],
        preview: "📚",
        paypalLink: "https://paypal.me/bandecchiluca/StudentPlanner",
        stripeLink: ""
    },
    {
        id: 8,
        name: "Digital Wellness Calendar",
        description: "Focus su salute digitale. Gestisci tempo schermo, mindfulness e abitudini salutari.",
        price: 5.90,
        emoji: "🧘",
        category: "mensile",
        formats: ["PDF", "Notion"],
        features: [
            "Tracker tempo schermo",
            "Promemoria mindfulness",
            "Tracker sonno e acqua",
            "Esercizi giornalieri",
            "Spazi per riflessioni"
        ],
        preview: "🧘",
        paypalLink: "https://paypal.me/bandecchiluca/WellnessCalendar",
        stripeLink: ""
    },
    {
        id: 9,
        name: "Content Creator Calendar",
        description: "Calendario per creator e social media manager. Pianifica contenuti per tutte le piattaforme.",
        price: 12.90,
        emoji: "🎬",
        category: "notion",
        formats: ["Notion Template", "PDF"],
        features: [
            "Pianificazione contenuti",
            "Editorial calendar",
            "Tracker engagement",
            "Idee e brainstorm",
            "Analisi performance"
        ],
        preview: "🎬",
        paypalLink: "https://paypal.me/bandecchiluca/ContentCreator",
        stripeLink: ""
    },
    {
        id: 10,
        name: "Budget Mensile",
        description: "Tieni sotto controllo le tue finanze con questo tracker spese intuitivo e funzionale.",
        price: 6.90,
        emoji: "💰",
        category: "mensile",
        formats: ["PDF", "Excel"],
        features: [
            "Tracciamento entrate/uscite",
            "Categorizzazione automatica",
            "Grafici e statistiche",
            "Obiettivi di risparmio",
            "Report mensile PDF"
        ],
        preview: "💰",
        paypalLink: "https://paypal.me/bandecchiluca/BudgetMensile",
        stripeLink: ""
    },
    {
        id: 11,
        name: "Daily Focus Planner",
        description: "Il planner giornaliero per massimizzare la produttività. Focus, action items e reflection.",
        price: 4.90,
        emoji: "🎯",
        category: "settimanale",
        formats: ["PDF", "GoodNotes"],
        features: [
            "Routine mattutina e serale",
            "Top 3 priorità giornaliere",
            "Time blocking integrato",
            "End of day review",
            "Gratitude journaling"
        ],
        preview: "🎯",
        paypalLink: "https://paypal.me/bandecchiluca/DailyFocus",
        stripeLink: ""
    },
    {
        id: 12,
        name: "Fitness & Nutrition Tracker",
        description: "Il tuo coach personale. Traccia workout, pasti, progressi e raggiungi i tuoi obiettivi fitness.",
        price: 8.90,
        emoji: "💪",
        category: "planner",
        formats: ["PDF", "Excel", "Notion"],
        features: [
            "Tracker workout settimanale",
            "Piano alimentare mensile",
            "Progressi e misurazioni",
            "Obiettivi fitness",
            "Playlist workout"
        ],
        preview: "💪",
        paypalLink: "https://paypal.me/bandecchiluca/FitnessTracker",
        stripeLink: ""
    }
];

// Export for use in other files
window.products = products;
