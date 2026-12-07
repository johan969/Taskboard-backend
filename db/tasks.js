const tasks = [
 {
    id: 1,
    title: "Skapa dashboard",
    description: "Designa och skissa upp vyerna för dashboarden i Figma.",
    assignee: "Amina",
    category: "Design",
    priority: "Hög",
    status: "todo",
  },
  {
    id: 2,
    title: "Sätta upp databas",
    description: "Konfigurera PostgreSQL och definiera scheman.",
    assignee: "Erik",
    category: "Backend",
    priority: "Medium",
    status: "todo",
  },
  {
    id: 3,
    title: "Säkerhetsgranskning",
    description: "Genomföra kodgranskning av autentiseringsflödet.",
    assignee: "Sara",
    category: "Säkerhet",
    priority: "Hög",
    status: "todo",
  },

  {
    id: 4,
    title: "Bygga formulär",
    description: "Implementera validering i kontaktformuläret.",
    assignee: "Lina",
    category: "Frontend",
    priority: "Medium",
    status: "doing",
  },
  {
    id: 5,
    title: "API-integration",
    description: "Koppla ihop frontend med REST-API:et.",
    assignee: "Amina",
    category: "Frontend",
    priority: "Hög",
    status: "doing",
  },
  {
    id: 6,
    title: "Skriva dokumentation",
    description: "Uppdatera README och API-dokumentationen.",
    assignee: "Erik",
    category: "Dokumentation",
    priority: "Låg",
    status: "doing",
  },

  {
    id: 7,
    title: "Skriva tester",
    description: "Enhetstester för alla verktygsfunktioner.",
    assignee: "Oskar",
    category: "Testning",
    priority: "Låg",
    status: "done",
  },
  {
    id: 8,
    title: "Konfigurera Vite",
    description: "Sätta upp projektmallen med React och TypeScript.",
    assignee: "Lina",
    category: "DevOps",
    priority: "Hög",
    status: "done",
  },
  {
    id: 9,
    title: "Stajla komponenter",
    description: "Skriva grundläggande CSS med Flexbox.",
    assignee: "Oskar",
    category: "Design",
    priority: "Medium",
    status: "done",
  },
];

let nextId = tasks.length + 1;

export function getAllTasks(){
    return tasks;
}

export function createTask(task){

    const newTask = {
        ...task,
        id: nextId,
    };

    tasks.push(newTask);
    nextId += 1;

    return newTask;

}