// Spanish text for everything the script writes into the page.
// The slides' own strings live in assets/template.html as L({ en, es }).

const CASES = {
  'Building apps & sites': 'Apps y webs', 'Fixing bugs': 'Arreglar bugs', 'Automation & agents': 'Automatización y agentes',
  'Writing & content': 'Escritura y contenido', 'Data & analysis': 'Datos y análisis', 'Research & learning': 'Investigar y aprender',
  'Design & media': 'Diseño y multimedia', 'DevOps & setup': 'DevOps y configuración', 'Refactoring & cleanup': 'Refactorizar y ordenar',
  'Testing & review': 'Pruebas y revisión', 'Everything else': 'Todo lo demás',
};

const PLACES = {
  'Claude app chats': 'Chats de la app de Claude', 'the Claude app': 'la app de Claude',
  'Home folder': 'Carpeta personal', Desktop: 'Escritorio', Documents: 'Documentos', Downloads: 'Descargas', unknown: 'Sin nombre',
};

// key: [masculine name, feminine name, tagline, description]
const PERSONAS = {
  architect: ['El Arquitecto', 'La Arquitecta', 'Viniste a construir, y construiste mucho.', 'Casi todo tu tiempo con Claude fue para crear: archivos nuevos, cambios grandes, sistemas enteros. Tú piensas en planos y Claude pone los ladrillos.'],
  owl: ['El Búho', 'La Lechuza', 'Tus mejores ideas llegan de noche.', 'Buena parte de tus prompts salieron después de las 21:00. Mientras los demás dormían, Claude y tú seguíais a lo vuestro.'],
  lark: ['El Madrugador', 'La Madrugadora', 'Primero café, luego Claude.', 'Tu mejor trabajo sale antes de que la mayoría abra el portátil. La magia ocurre por la mañana.'],
  delegator: ['El Delegador', 'La Delegadora', '¿Para qué hacerlo a solas si puedes dirigir un equipo?', 'Lanzaste subagentes como si el presupuesto fuera infinito. Para ti Claude es un equipo, no un chat.'],
  shipper: ['El Lanzador', 'La Lanzadora', 'Si no hay commit, no ha pasado.', 'Tus sesiones acaban en commits. Tratas a Claude como a alguien del equipo que tiene que sacar las cosas adelante.'],
  toolsmith: ['El Forjador', 'La Forjadora', 'Construiste las herramientas que construyen las cosas.', 'Skills, comandos y conectores mueven tu forma de trabajar. Has convertido a Claude en tu propia máquina a medida.'],
  marathoner: ['El Maratoniano', 'La Maratoniana', 'No abres una sesión. Te mudas a ella.', 'Tus sesiones son largas y profundas. Cuando coges un problema, no lo sueltas hasta resolverlo.'],
  speedrunner: ['El Velocista', 'La Velocista', 'Entrar, hecho, siguiente.', 'Muchas sesiones cortas y certeras. Sabes lo que quieres, lo pides y pasas a otra cosa.'],
  wordsmith: ['El Escritor', 'La Escritora', 'Tu teclado tiene voz propia.', 'Guiones, posts, correos y esquemas. Claude te acompañó más escribiendo que programando.'],
  detective: ['El Detective', 'La Detective', 'No hay bug que se te resista.', 'Te pasaste el año buscando qué fallaba y por qué. Los mensajes de error no te asustan: te dicen dónde mirar.'],
  explorer: ['El Explorador', 'La Exploradora', 'Un proyecto nuevo en cada parpadeo.', 'Saltaste entre más proyectos de los que mucha gente toca en años. Lo tuyo es la curiosidad.'],
  diplomat: ['El Diplomático', 'La Diplomática', 'Buenos modales, también con las máquinas.', 'Dijiste «por favor» y «gracias» más que casi nadie. Cuando la IA tome el mando, estás en la lista buena.'],
};

// English letter: [Spanish letter, masculine word, feminine word, line]
const LETTERS = {
  B: ['C', 'Constructor', 'Constructora', 'Escribes más de lo que lees.'], R: ['L', 'Lector', 'Lectora', 'Exploras antes de tocar nada.'],
  D: ['D', 'Delegador', 'Delegadora', 'Repartes trabajo entre subagentes.'], S: ['S', 'Solo', 'Sola', 'Claude y tú, cara a cara.'],
  O: ['N', 'Noctámbulo', 'Noctámbula', 'Rindes más tarde.'], L: ['M', 'Madrugador', 'Madrugadora', 'Rindes más temprano.'],
  M: ['F', 'Fondista', 'Fondista', 'Sesiones largas y profundas.'], Q: ['R', 'Rápido', 'Rápida', 'Sesiones cortas y certeras.'],
};

const TRAITS = { Builder: 'Construir', 'Night owl': 'De noche', Delegator: 'Delegar', Marathoner: 'Sesiones largas' };

const CLOCK = {
  'Night Owl': ['noctámbulo', 'noctámbula'], 'Early Bird': ['madrugador', 'madrugadora'], 'Morning Builder': ['constructor de mañanas', 'constructora de mañanas'],
  'Afternoon Grinder': ['currante de tarde', 'currante de tarde'], 'Evening Shipper': ['lanzador de tarde-noche', 'lanzadora de tarde-noche'],
};

export function toSpanish(data) {
  const g = data.gender === 'f' ? 1 : 0;
  const place = n => PLACES[n] ?? n;
  const d = structuredClone(data);
  for (const u of d.useCases || []) { u.key = u.name; u.name = CASES[u.name] ?? u.name; }
  for (const p of d.projects || []) p.name = place(p.name);
  if (d.longestSession) d.longestSession.project = place(d.longestSession.project);
  if (d.firstPrompt) d.firstPrompt.project = place(d.firstPrompt.project);
  if (d.chat?.longest?.name === 'Untitled chat') d.chat.longest.name = 'Chat sin título';
  if (d.clock) { d.clock.label = CLOCK[d.clock.label]?.[g] ?? d.clock.label; if (d.clock.peakHour != null) d.clock.peakLabel = `${d.clock.peakHour}:00`; }
  const p = d.personality, t = p && PERSONAS[p.key];
  if (t) {
    p.name = t[g]; p.tagline = t[2]; p.desc = t[3];
    p.runnerUp = PERSONAS[p.runnerUpKey]?.[g] ?? null;
    p.legend = (p.legend || []).map(l => { const x = LETTERS[l.letter]; return x ? { letter: x[0], word: x[1 + g], line: x[3] } : l; });
    p.code = p.legend.map(l => l.letter).join('');
    for (const x of p.traits || []) x.label = TRAITS[x.label] ?? x.label;
  }
  return d;
}
