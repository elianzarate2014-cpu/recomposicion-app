{
'use strict';
/* ========== utilidades ========== */
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
const clone = o => JSON.parse(JSON.stringify(o));
const pad = n => String(n).padStart(2, '0');
const key = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const todayK = () => key(new Date());
const dow = d => (d.getDay() + 6) % 7; // lunes = 0
const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const DAYS_S = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const MONTHS = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const r0 = n => Math.round(n), r1 = n => Math.round(n * 10) / 10;
const fmt = (n, d = 0) => n == null || isNaN(n) ? '—' : Number(n).toLocaleString('es-ES', {maximumFractionDigits: d, minimumFractionDigits: 0});
const num = v => { if (v === '' || v == null) return null; const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? null : n; };
const toMin = t => { const [h, m] = String(t || '0:0').split(':').map(Number); return h * 60 + (m || 0); };
const daysBetween = (a, b) => Math.round((parseKey(b) - parseKey(a)) / 864e5);
const mondayOf = d => addDays(d, -dow(d));
const fmtDur = ms => { const s = Math.max(0, Math.floor(ms / 1000)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60; return (h ? h + ':' + pad(m) : m) + ':' + pad(ss); };
const fmtMin = m => m == null ? '—' : (m >= 60 ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : '') : m + ' min');

const IC = {
  home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  dumb:'<path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/>',
  food:'<path d="M4 3v8a3 3 0 003 3v7M7 3v8M10 3v8a3 3 0 01-3 3"/><path d="M17 3c-2 2-3 5-3 8h3v10"/>',
  cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h12L22 7H6.2"/>',
  chart:'<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>',
  check:'<path d="M5 12l5 5L20 7"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>',
  play:'<path d="M7 4l13 8-13 8z"/>', pause:'<path d="M8 5v14M16 5v14"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chev:'<path d="M9 6l6 6-6 6"/>', back:'<path d="M15 6l-6 6 6 6"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  swap:'<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  up:'<path d="M12 19V5M5 12l7-7 7 7"/>', down:'<path d="M12 5v14M5 12l7 7 7-7"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 00-2-2H5a2 2 0 00-2 2v9a2 2 0 002 2h3"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  moon:'<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>', steps:'<path d="M8 14c-2 0-3-2-3-5s1-6 3-6 3 3 3 6-1 5-3 5zM16 21c-2 0-3-2-3-5s1-5 3-5 3 2 3 5-1 5-3 5z"/>',
  flame:'<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-6 5-6 9-1-1-2-2-2-4-1 2-1 4-1 6 0 5 3 8 7 8z"/>',
  phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>', drop:'<path d="M12 3s7 7 7 12a7 7 0 01-14 0c0-5 7-12 7-12z"/>',
  star:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>', heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 9c0 6-8 11-8 11z"/>',
  cam:'<path d="M4 7h3l2-3h6l2 3h3v13H4z"/><circle cx="12" cy="13" r="4"/>', share:'<path d="M12 3v13M7 8l5-5 5 5M5 14v7h14v-7"/>',
  stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>', walk:'<circle cx="13" cy="4" r="2"/><path d="M10 22l2-7 3 3v6M8 12l2-4 4 1 2 4"/>',
  bed:'<path d="M3 18V7M3 13h18v5M21 18v-5a3 3 0 00-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>', cloud:'<path d="M7 18a5 5 0 01-.5-10A6 6 0 0118 9a4.5 4.5 0 01-1 9z"/>'
};
const ic = (n, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24">${IC[n] || ''}</svg>`;

/* ========== datos por defecto (editables) ========== */
const MUSCLES = {pecho:'Pecho', espalda:'Espalda', hombros:'Hombros', biceps:'Bíceps', triceps:'Tríceps', cuadriceps:'Cuádriceps', femorales:'Femorales', gemelos:'Gemelos', abdomen:'Abdomen', gluteos:'Glúteos', otro:'Otro'};
const LOADS = {mancuerna:'Mancuerna (kg por mancuerna)', barra:'Barra (kg totales, barra incluida)', maquina:'Máquina (kg de la pila)', polea:'Polea (kg de la pila)', corporal:'Peso corporal (+ lastre)'};
const LOAD_S = {mancuerna:'kg/manc.', barra:'kg total', maquina:'kg', polea:'kg', corporal:'+kg'};

const TIPS = {
  'Press inclinado con mancuernas':'Banco a 30°. Escápulas juntas y abajo; baja controlado hasta la altura del pecho superior y empuja sin chocar las mancuernas.',
  'Press plano en máquina o barra':'Pies firmes, escápulas retraídas. Baja controlado al pecho medio y empuja en línea recta.',
  'Aperturas en polea':'Codos ligeramente flexionados y fijos. Abre hasta notar estiramiento del pecho y junta las manos apretando.',
  'Extensión de tríceps con cuerda':'Codos pegados al cuerpo. Extiende del todo separando la cuerda abajo; sube sin mover los codos.',
  'Extensión de tríceps sobre la cabeza':'De espaldas a la polea, codos apuntando al frente. Estira bien arriba sin arquear la zona lumbar.',
  'Dominadas o jalón al pecho':'Agarre algo más ancho que hombros. Lleva los codos hacia las costillas y el pecho hacia la barra; baja hasta estirar.',
  'Remo con apoyo de pecho':'Pecho apoyado, tira con los codos hacia atrás y aprieta las escápulas un segundo.',
  'Remo unilateral en polea':'Tira el codo hacia la cadera, rota ligeramente el torso al estirar para buscar recorrido.',
  'Pájaros en máquina':'Para el deltoides posterior. Brazos casi rectos, abre en arco sin encoger los hombros.',
  'Curl de bíceps inclinado':'Banco a 45-60°, brazos colgando por detrás del torso. Sube sin adelantar los codos.',
  'Curl martillo':'Agarre neutro. Codos quietos a los lados; sube y baja controlado.',
  'Sentadilla hack o prensa':'Pies a la anchura de hombros. Baja hasta donde mantengas la espalda apoyada y empuja con todo el pie.',
  'Peso muerto rumano':'Rodillas semiflexionadas fijas. Lleva la cadera atrás con la espalda neutra hasta notar los femorales; sube apretando glúteo.',
  'Extensión de cuádriceps':'Ajusta el eje a la rodilla. Extiende del todo, pausa un instante arriba y baja lento.',
  'Curl femoral sentado':'Muslos bien sujetos. Flexiona hasta el final y controla la subida.',
  'Elevación de gemelos':'Estira del todo abajo con pausa de un segundo y sube a la punta máxima.',
  'Crunch abdominal en polea':'De rodillas, cuerda junto a la cabeza. Enrolla el tronco llevando costillas a la pelvis; la cadera no se mueve.',
  'Elevación de piernas':'Colgado o en paralelas. Sube las piernas enrollando la pelvis, sin balanceo.',
  'Press militar con mancuernas':'Sentado con respaldo. Empuja desde la altura de las orejas hasta arriba sin bloquear de golpe.',
  'Elevaciones laterales en polea':'Polea baja, cable por delante. Sube el brazo en lateral hasta la altura del hombro, guiando con el codo.',
  'Curl de bíceps predicador':'Axila pegada al banco. Baja casi hasta estirar sin rebotar.',
  'Curl de bíceps en polea':'Codos fijos, tensión continua; aprieta arriba.',
  'Extensión de tríceps en polea':'Barra o cuerda, codos fijos a los costados, extiende completo.',
  'Press inclinado en máquina':'Asiento a la altura que lleve las asas al pecho superior. Empuja sin despegar la espalda.',
  'Jalón al pecho':'Lleva la barra a la parte alta del pecho con el torso ligeramente inclinado atrás.',
  'Remo sentado en polea':'Espalda neutra, tira al ombligo, junta escápulas y vuelve estirando.',
  'Aperturas en máquina':'Codos a la altura de los hombros, abre hasta estirar y cierra apretando.',
  'Elevaciones laterales suaves':'Carga ligera, técnica perfecta. Si los hombros siguen cargados del viernes, omítelas.'
};

const ex = (n, sets, reps, m, load, comp) => ({id: uid(), name: n, sets, reps, m, load, comp: !!comp});
function defaultWorkouts() {
  return {
    pecho: {name:'Pecho y tríceps', ex:[ex('Press inclinado con mancuernas',4,'8-10','pecho','mancuerna',1), ex('Press plano en máquina o barra',3,'8-12','pecho','maquina',1), ex('Aperturas en polea',3,'12-15','pecho','polea'), ex('Extensión de tríceps con cuerda',3,'10-12','triceps','polea'), ex('Extensión de tríceps sobre la cabeza',3,'10-15','triceps','polea')]},
    espalda: {name:'Espalda y bíceps', ex:[ex('Dominadas o jalón al pecho',4,'8-12','espalda','maquina',1), ex('Remo con apoyo de pecho',3,'8-12','espalda','maquina',1), ex('Remo unilateral en polea',3,'10-12','espalda','polea'), ex('Pájaros en máquina',3,'12-15','hombros','maquina'), ex('Curl de bíceps inclinado',3,'10-12','biceps','mancuerna'), ex('Curl martillo',2,'10-12','biceps','mancuerna')]},
    pierna: {name:'Piernas y abdomen', ex:[ex('Sentadilla hack o prensa',4,'8-12','cuadriceps','maquina',1), ex('Peso muerto rumano',3,'8-10','femorales','barra',1), ex('Extensión de cuádriceps',3,'12-15','cuadriceps','maquina'), ex('Curl femoral sentado',3,'10-15','femorales','maquina'), ex('Elevación de gemelos',4,'12-15','gemelos','maquina'), ex('Crunch abdominal en polea',3,'12-15','abdomen','polea'), ex('Elevación de piernas',3,'10-15','abdomen','corporal')]},
    hombro: {name:'Hombros y brazos', ex:[ex('Press militar con mancuernas',3,'8-10','hombros','mancuerna',1), ex('Elevaciones laterales en polea',4,'12-20','hombros','polea'), ex('Pájaros en máquina',3,'12-15','hombros','maquina'), ex('Curl de bíceps predicador',3,'10-12','biceps','maquina'), ex('Curl de bíceps en polea',2,'10-15','biceps','polea'), ex('Extensión de tríceps en polea',3,'10-12','triceps','polea'), ex('Extensión de tríceps sobre la cabeza',2,'10-15','triceps','polea')]},
    torso: {name:'Torso completo', ex:[ex('Press inclinado en máquina',3,'8-12','pecho','maquina',1), ex('Jalón al pecho',3,'8-12','espalda','maquina',1), ex('Remo sentado en polea',3,'10-12','espalda','polea',1), ex('Aperturas en máquina',3,'12-15','pecho','maquina'), ex('Elevaciones laterales suaves',2,'15-20','hombros','mancuerna'), ex('Crunch abdominal en polea',3,'12-15','abdomen','polea')]}
  };
}
const F = (id, name, cat, unit, ug, pack, kcal, p, c, f, fib, kind, extra = {}) => ({id, name, brand:'', cat, unit, ug, pack, price:null, kcal, p, c, f, fib, kind, est:true, ...extra});
function defaultFoods() {
  return [
    F('tortilla','Tortilla de trigo proteica','carb','ud',40,8,280,18,38,6,8,'seco'),
    F('tortilla_n','Tortilla de trigo normal','carb','ud',40,8,310,8.5,52,7.5,3,'seco'),
    F('huevo','Huevo M (sin cáscara)','prot','ud',55,12,143,12.6,0.7,9.5,0,'crudo'),
    F('aguacate','Aguacate (pulpa)','fat','g',null,140,160,2,1.9,14.7,6.7,'crudo',{packName:'aguacate ≈140 g pulpa'}),
    F('yogur','Yogur o postre proteico','prot','ud',150,4,60,10,4,0.3,0,'cocinado'),
    F('patata','Patatas','carb','g',null,2000,77,2,17,0.1,2.2,'crudo'),
    F('verdura','Verduras congeladas variadas','veg','g',null,1000,35,2.2,4.5,0.4,3,'crudo'),
    F('atun','Atún al natural','prot','g',null,156,110,25,0,1,0,'escurrido',{packName:'pack 3 latas (≈156 g escurrido)'}),
    F('sardina','Sardinas en aceite','prot','g',null,85,210,24,0,12.5,0,'escurrido',{packName:'lata (≈85 g escurrido)'}),
    F('caballa','Caballa en aceite','prot','g',null,85,230,22,0,16,0,'escurrido',{packName:'lata (≈85 g escurrido)'}),
    F('merluza','Merluza','prot','g',null,400,75,16.5,0,1,0,'crudo'),
    F('pollo','Pechuga de pollo','prot','g',null,500,110,23,0,1.5,0,'crudo'),
    F('salmon','Salmón','prot','g',null,250,200,20,0,13,0,'crudo'),
    F('cottage','Queso cottage','prot','g',null,200,98,11.5,3.4,4.3,0,'cocinado'),
    F('skyr','Skyr natural','prot','g',null,450,63,11,4,0.2,0,'cocinado'),
    F('whey','Proteína en polvo','prot','g',null,1000,380,75,8,6,0,'seco'),
    F('platano','Plátano (sin piel)','carb','ud',120,1,89,1.1,20,0.3,2.6,'crudo'),
    F('avena','Copos de avena','carb','g',null,500,372,13.5,59,7,10,'seco'),
    F('arroz','Arroz','carb','g',null,1000,350,7,77,0.6,1,'seco'),
    F('pasta','Pasta','carb','g',null,500,355,12.5,70,1.5,3,'seco'),
    F('aceite','Aceite de oliva','fat','g',null,920,900,0,0,100,0,'cocinado',{packName:'botella 1 L (≈920 g)'}),
    F('creatina','Creatina monohidrato','sup','g',null,300,0,0,0,0,0,'seco')
  ];
}
function defaultMenu() {
  return [
    {id:'des', t:'09:30', name:'Desayuno', title:'Tortillas con huevo y aguacate', img:'desayuno.jpg', items:[{f:'tortilla',q:2},{f:'huevo',q:2},{f:'aguacate',q:50},{f:'yogur',q:1}]},
    {id:'com', t:'14:00', name:'Comida', title:'Bandeja de patatas y verduras al horno', img:'comida.jpg', items:[{f:'patata',q:400,qr:300},{f:'verdura',q:250},{f:'atun',q:120,rot:['atun','caballa']},{f:'cottage',q:100},{f:'aceite',q:10}]},
    {id:'mer', t:'17:00', name:'Merienda preentreno', title:'Batido rápido', img:'merienda.jpg', items:[{f:'whey',q:30},{f:'platano',q:1},{f:'avena',q:50}]},
    {id:'cen', t:'20:30', name:'Cena', title:'Bowl de arroz, pescado y verduras', img:'cena.jpg', items:[{f:'arroz',q:80,qr:60},{f:'sardina',q:100},{f:'verdura',q:200},{f:'cottage',q:100}]}
  ];
}
function defaultState() {
  const start = todayK();
  return {
    v: 1, t: 0,
    profile: {name:'Elian', age:23, height:180, startWeight:77, start, months:6, exp:'1-3 años', activity:'Sedentaria (trabajo desde casa)'},
    settings: {theme:'pink', units:'kg', adapt:false, autoRest:true, restComp:150, restIso:90, creatine:5, water:2.5},
    schedule: [['09:00','Despertar'],['09:30','Desayuno'],['11:00','Paseo de 30 minutos'],['14:00','Comida'],['17:00','Merienda preentrenamiento'],['18:15','Prepararme para ir al gimnasio'],['18:30','Empezar entrenamiento'],['19:45','Cardio cuando corresponda'],['20:30','Cena'],['00:00','Dejar los reels y desconectar'],['01:00','Dormir']].map(([t, a]) => ({id:uid(), t, a})),
    targets: {train:{kcal:2250,p:160,c:257,f:65}, rest:{kcal:2100,p:160,c:220,f:65}, steps:8000, stepsMax:10000, sleepMin:7, sleepMax:9, sleepGoal:8, wake:'09:00'},
    reels: [{w:0,min:660,l:'Situación inicial'},{w:1,min:360,l:'Semana 1'},{w:2,min:240,l:'Semana 2'},{w:3,min:120,l:'Semana 3'},{w:4,min:60,l:'Semana 4'},{w:5,min:45,l:'Objetivo posterior (30-60 min)'}],
    bed: [{weeks:2,t:'02:30'},{weeks:2,t:'02:00'},{weeks:2,t:'01:30'},{weeks:0,t:'01:00'}],
    workouts: defaultWorkouts(),
    plan: [{w:'pecho',cardio:20,cn:''},{w:'espalda',cardio:20,cn:''},{w:'pierna',cardio:0,cn:'Cardio opcional suave'},{w:'',l:'Descanso activo',cardio:0,cn:'Paseo'},{w:'hombro',cardio:20,cn:''},{w:'torso',cardio:0,cn:'Cardio opcional'},{w:'',l:'Descanso',cardio:0,cn:'Paseo opcional'}],
    cardio: {mode:'Cinta inclinada caminando', speed:'4,5-5,5 km/h', incline:'5-10 %'},
    foods: defaultFoods(),
    menu: defaultMenu(),
    favs: [],
    longGoals: [{id:uid(), t:'Recomposición corporal sostenible en 6 meses', done:false},{id:uid(), t:'Hombros, pecho superior y espalda más desarrollados', done:false},{id:uid(), t:'Dormir 8 horas con hora de acostarse a la 01:00', done:false},{id:uid(), t:'Reels por debajo de 1 hora al día', done:false}],
    days: {}, sessions: [], active: null, measures: [], reviews: [], suggestions: [],
    inv: {}, shop: {trainDays:5, restDays:2, bought:{}, manual:[]}
  };
}

/* ========== almacenamiento: local + nube (privado por usuario) ========== */
const LS = 'recomp-elian-v1';
let S;
function loadLocal() {
  try { const raw = localStorage.getItem(LS); if (raw) return migrate(JSON.parse(raw)); } catch (e) {}
  return null;
}
function migrate(s) {
  const d = defaultState();
  for (const k in d) if (s[k] === undefined) s[k] = d[k];
  for (const k in d.settings) if (s.settings[k] === undefined) s.settings[k] = d.settings[k];
  for (const k in d.targets) if (s.targets[k] === undefined) s.targets[k] = d.targets[k];
  return s;
}
S = loadLocal() || defaultState();
let saveTimer = null;
function save(skipCloud) {
  S.t = Date.now();
  try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) { /* almacenamiento no disponible */ }
  if (!skipCloud) { clearTimeout(saveTimer); saveTimer = setTimeout(pushCloud, 1500); }
}
const cloud = {db:null, col:null, status:'local', sent:{}, busy:false, again:false};
function chunks(s) {
  const out = {}, base = {};
  for (const k in s) if (k !== 'days' && k !== 'sessions') base[k] = s[k];
  out['core'] = base;
  for (const k in s.days) { const m = 'd-' + k.slice(0, 7); (out[m] = out[m] || {})[k] = s.days[k]; }
  for (const x of s.sessions) { const m = 's-' + (x.date || '0000-00').slice(0, 7); (out[m] = out[m] || {list:[]}).list.push(x); }
  return out;
}
async function pushCloud() {
  if (!cloud.col) return;
  if (cloud.busy) { cloud.again = true; return; }
  cloud.busy = true;
  try {
    const ch = chunks(S); const ids = Object.keys(ch);
    for (const id of ids) {
      const j = JSON.stringify(ch[id]);
      if (cloud.sent[id] === j) continue;
      await cloud.col.doc(id).set({j});
      cloud.sent[id] = j;
    }
    const meta = JSON.stringify({ids, t: S.t});
    if (cloud.sent.meta !== meta) { await cloud.col.doc('meta').set({ids, t: S.t}); cloud.sent.meta = meta; }
    setCloud('ok');
  } catch (e) {
    setCloud(e && e.code === 'quota_exceeded' ? 'full' : 'err');
  }
  cloud.busy = false;
  if (cloud.again) { cloud.again = false; pushCloud(); }
}
function setCloud(st) { cloud.status = st; const el = document.getElementById('cloudSt'); if (el) el.innerHTML = cloudLabel(); }
function cloudLabel() {
  return {local:'Solo en este dispositivo', loading:'Conectando con la nube…', ok:'Sincronizado en tu espacio privado', err:'Sin conexión con la nube: guardado en este dispositivo', full:'Espacio de la nube lleno: exporta un JSON'}[cloud.status] || '';
}
async function initCloud() {
  let timer;
  try {
    if (!window.claude || !window.claude.use) return;
    setCloud('loading');
    timer = setTimeout(() => { if (cloud.status === 'loading') setCloud('err'); }, 10000);
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    if (!db || !user) { clearTimeout(timer); setCloud('local'); return; }
    const id = await user.id();
    if (!id) { clearTimeout(timer); setCloud('local'); return; }
    cloud.db = db; cloud.col = db.collection('data/users/' + id);
    const meta = await cloud.col.doc('meta').get();
    clearTimeout(timer);
    if (meta.exists) {
      const m = meta.data();
      if ((m.t || 0) > (S.t || 0)) {
        const parts = await Promise.all(m.ids.map(i => cloud.col.doc(i).get()));
        const ns = {days:{}, sessions:[]};
        parts.forEach((p, i) => {
          if (!p.exists) return; const j = p.data().j; cloud.sent[m.ids[i]] = j; const o = JSON.parse(j);
          if (m.ids[i] === 'core') Object.assign(ns, o);
          else if (m.ids[i].startsWith('d-')) Object.assign(ns.days, o);
          else if (m.ids[i].startsWith('s-')) ns.sessions.push(...(o.list || []));
        });
        ns.sessions.sort((a, b) => (a.startedAt || 0) - (b.startedAt || 0));
        S = migrate(ns); S.t = m.t;
        try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {}
        cloud.sent.meta = JSON.stringify({ids:m.ids, t:m.t});
        setCloud('ok'); render(); toast('Datos cargados desde tu espacio en la nube');
        return;
      }
    }
    setCloud('ok'); pushCloud();
  } catch (e) { clearTimeout(timer); setCloud('err'); }
}

/* ========== cálculo ========== */
const food = id => S.foods.find(f => f.id === id);
const day = k => S.days[k] || (S.days[k] = {});
const dayRO = k => S.days[k] || {};
function planFor(d) { return S.plan[dow(d)] || {}; }
function isTrain(d) { const p = planFor(d); return !!(p.w && S.workouts[p.w]); }
function dayType(k) { const d = dayRO(k); if (d.type) return d.type; return isTrain(parseKey(k)) ? 'train' : 'rest'; }
const dayNum = k => Math.floor(parseKey(k).getTime() / 864e5 + 0.5);
function itemFood(it, k) {
  if (it.rot && it.rot.length > 1) return it.rot[dayNum(k) % it.rot.length];
  return it.f;
}
function itemQty(it, type) { return type === 'rest' && it.qr != null ? it.qr : it.q; }
function grams(fd, q) { return fd && fd.unit === 'ud' ? q * (fd.ug || 0) : q; }
function macros(fid, q) {
  const fd = food(fid); if (!fd) return {kcal:0,p:0,c:0,f:0};
  const g = grams(fd, q) / 100;
  return {kcal:(fd.kcal || 0) * g, p:(fd.p || 0) * g, c:(fd.c || 0) * g, f:(fd.f || 0) * g};
}
const addM = (a, b) => ({kcal:a.kcal + b.kcal, p:a.p + b.p, c:a.c + b.c, f:a.f + b.f});
const Z = () => ({kcal:0,p:0,c:0,f:0});
function mealMacros(m, k, type) { return m.items.reduce((a, it) => addM(a, macros(itemFood(it, k), itemQty(it, type))), Z()); }
function dayPlanMacros(k, type) { return S.menu.reduce((a, m) => addM(a, mealMacros(m, k, type)), Z()); }
function consumed(k) {
  const d = dayRO(k), type = dayType(k); let t = Z();
  for (const m of S.menu) if (d.meals && d.meals[m.id]) t = addM(t, d.mealSnap && d.mealSnap[m.id] ? d.mealSnap[m.id].m : mealMacros(m, k, type));
  for (const x of d.extras || []) t = addM(t, macros(x.f, x.q));
  return t;
}
function target(type) { return S.targets[type === 'train' ? 'train' : 'rest']; }
function weekIndex(k) { return Math.floor(daysBetween(S.profile.start, k) / 7) + 1; }
function reelsLimit(k) {
  const w = Math.max(1, weekIndex(k)); const st = S.reels.filter(r => r.w > 0).sort((a, b) => a.w - b.w);
  if (!st.length) return S.reels[0] || {min:60, l:''}; let cur = st[0]; for (const r of st) if (w >= r.w) cur = r; return cur;
}
function bedTarget(k) {
  const w = Math.max(0, Math.floor(daysBetween(S.profile.start, k) / 7)); let acc = 0;
  for (let i = 0; i < S.bed.length; i++) { const b = S.bed[i]; if (i === S.bed.length - 1 || w < acc + b.weeks) return {t:b.t, i, n:S.bed.length}; acc += b.weeks; }
  return {t:'01:00', i:0, n:1};
}
function sessionOn(k) { return S.sessions.filter(s => s.date === k && s.endedAt); }
function cardioOn(k) { return S.sessions.some(s => s.date === k && s.cardio && num(s.cardio.min) > 0) || !!(dayRO(k).cardio && num(dayRO(k).cardio.min) > 0); }
const HABITS = [
  {id:'nutri', l:'Cumplir mi objetivo nutricional', auto:true},
  {id:'prot', l:'≈ 160 g de proteína', auto:true},
  {id:'train', l:'Entreno o descanso programado', auto:true},
  {id:'steps', l:'Pasos del día', auto:true},
  {id:'sleep', l:'Dormir entre 7 y 9 horas', auto:true},
  {id:'screen', l:'Límite de reels', auto:true},
  {id:'am', l:'Sin reels la primera hora del día'},
  {id:'pm', l:'Sin reels la última hora antes de dormir'}
];
function habitState(k) {
  const d = dayRO(k), type = dayType(k), tg = target(type), c = consumed(k), out = {};
  const mealsDone = S.menu.length && S.menu.every(m => d.meals && d.meals[m.id]);
  out.nutri = mealsDone || !!(d.h && d.h.nutri);
  out.prot = c.p >= tg.p * 0.95;
  out.train = type === 'train' ? sessionOn(k).length > 0 : !!(d.h && d.h.train);
  out.steps = d.steps != null && d.steps >= stepGoal(k);
  out.sleep = d.sleep != null && d.sleep >= S.targets.sleepMin && d.sleep <= S.targets.sleepMax;
  out.screen = d.screen != null && d.screen <= reelsLimit(k).min;
  out.am = !!(d.h && d.h.am); out.pm = !!(d.h && d.h.pm);
  const done = HABITS.filter(h => out[h.id]).length;
  return {out, done, total:HABITS.length, pct:done / HABITS.length};
}
function stepGoal(k) { return S.targets.steps; }
function hasAnyData(k) { const d = S.days[k]; return !!d && Object.keys(d).length > 0 || sessionOn(k).length > 0; }
function streak() {
  // racha tolerante: un día flojo por semana no la rompe
  let n = 0, misses = [], d = new Date();
  const todayOk = habitState(todayK()).pct >= 0.6;
  if (!todayOk) d = addDays(d, -1); else n = 1, d = addDays(d, -1);
  for (let i = 0; i < 400; i++) {
    const k = key(d); if (k < S.profile.start) break;
    if (habitState(k).pct >= 0.6) n++;
    else { misses = misses.filter(m => daysBetween(k, m) < 7); if (misses.length) break; misses.push(k); }
    d = addDays(d, -1);
  }
  return n;
}
function lastSetsFor(name, excludeId) {
  for (let i = S.sessions.length - 1; i >= 0; i--) {
    const s = S.sessions[i]; if (s.id === excludeId || !s.endedAt) continue;
    const e = s.ex.find(x => x.name === name); if (e && e.sets.some(t => t.done)) return {date:s.date, sets:e.sets.filter(t => t.done), load:e.load};
  }
  return null;
}
function suggestion(name, reps, load) {
  const last = lastSetsFor(name); if (!last) return null;
  const max = parseInt(String(reps).split('-').pop()) || 0; const w = Math.max(...last.sets.map(s => num(s.w) || 0));
  const allTop = last.sets.length && last.sets.every(s => (num(s.r) || 0) >= max && (num(s.w) || 0) >= w && (s.rir == null || s.rir === '' || num(s.rir) >= 1));
  if (allTop && max) { const inc = load === 'barra' ? 2.5 : load === 'mancuerna' ? 2 : 2.5; return `Hiciste ${max} reps en todas las series: prueba ${fmt(w + inc, 1)} kg`; }
  return null;
}
const e1rm = (w, r) => w * (1 + r / 30);
function exHistory(name) {
  const out = [];
  for (const s of S.sessions) { if (!s.endedAt) continue; const e = s.ex.find(x => x.name === name); if (!e) continue; const ds = e.sets.filter(t => t.done && num(t.w) != null && num(t.r)); if (!ds.length) continue;
    out.push({date:s.date, best:Math.max(...ds.map(t => e1rm(num(t.w), num(t.r)))), top:Math.max(...ds.map(t => num(t.w))), vol:ds.reduce((a, t) => a + num(t.w) * num(t.r), 0)}); }
  return out;
}
function allExNames() { const set = new Set(); for (const s of S.sessions) for (const e of s.ex) if (e.sets.some(t => t.done)) set.add(e.name); return [...set]; }
function prs() {
  return allExNames().map(n => { const h = exHistory(n); if (!h.length) return null; const top = h.reduce((a, b) => b.top > a.top ? b : a); const best = h.reduce((a, b) => b.best > a.best ? b : a); return {n, top:top.top, topDate:top.date, e1:best.best}; }).filter(Boolean);
}
function weeklyVolume() {
  const v = {}; const seen = new Set();
  S.plan.forEach(p => { if (!p.w || !S.workouts[p.w]) return; for (const e of S.workouts[p.w].ex) { const sets = effSets(e.sets); v[e.m] = (v[e.m] || 0) + sets; } });
  return v;
}
const effSets = n => S.settings.adapt && n >= 3 ? n - 1 : n;
/* ========== interfaz: base ========== */
const ui = {tab:'home', sub:{}, foodType:null, exView:null, prog:'reg', progEx:null, shopDays:null};
const TABS = [['home','Inicio','home'],['goals','Objetivos','target'],['train','Entreno','dumb'],['food','Comida','food'],['shop','Compra','cart'],['prog','Progreso','chart']];
const THEMES = {pink:['#ff2d87','#ff6fb0','rgba(255,45,135,.14)'], magenta:['#e0115f','#ff5c94','rgba(224,17,95,.15)'], violet:['#a855f7','#c99bff','rgba(168,85,247,.15)'], coral:['#ff5a5f','#ff8c8f','rgba(255,90,95,.14)']};
function applyTheme() { const t = THEMES[S.settings.theme] || THEMES.pink; const r = document.documentElement.style; r.setProperty('--acc', t[0]); r.setProperty('--acc2', t[1]); r.setProperty('--accbg', t[2]); }
const charts = {};
let chartN = 0;
function chart(type, data, h = 180) { const id = 'c' + (chartN++); charts[id] = {type, data}; return `<div class="fig" style="height:${h}px" data-chart="${id}"><svg></svg></div>`; }

function render() {
  applyTheme();
  chartN = 0; for (const k in charts) delete charts[k];
  $('#tabs').innerHTML = TABS.map(([id, l, i]) => `<button data-a="tab" data-v="${id}" class="${ui.tab === id ? 'on' : ''}" aria-label="${l}">${ic(i)}<span>${l}</span></button>`).join('');
  const v = {home:vHome, goals:vGoals, train:vTrain, food:vFood, shop:vShop, prog:vProg, settings:vSettings}[ui.tab] || vHome;
  $('#app').innerHTML = v();
  drawCharts(); tickTimers();
}
function openSheet(html) { $('#sheetBody').innerHTML = '<div class="grab"></div>' + html; $('#sheet').classList.add('on'); drawCharts(); }
function closeSheet() { $('#sheet').classList.remove('on'); $('#sheetBody').innerHTML = ''; }
let toastT, undoFn = null;
function toast(msg, undo) {
  undoFn = undo || null; const t = $('#toast');
  t.innerHTML = `<span>${esc(msg)}</span>` + (undo ? '<button data-a="undo">Deshacer</button>' : '');
  t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), undo ? 6000 : 2600);
}
function withUndo(msg, fn) { const snap = JSON.stringify(S); fn(); save(); render(); toast(msg, () => { S = JSON.parse(snap); save(); render(); }); }
let confirmFn = null;
function confirmBox(title, text, okLabel, fn) {
  confirmFn = fn;
  openSheet(`<h2>${esc(title)}</h2><p class="sub">${esc(text)}</p><div class="g2" style="margin-top:16px"><button class="btn" data-a="closeSheet">Cancelar</button><button class="btn pri" data-a="confirmOk">${esc(okLabel)}</button></div>`);
}
const hdr = (t, s, right = '') => `<div class="hdr"><div><h1>${t}</h1>${s ? `<p>${s}</p>` : ''}</div>${right}</div>`;
const chk = (on, a, attrs = '', auto) => `<button class="chk ${on ? 'on' : ''} ${auto ? 'auto' : ''}" data-a="${a}" ${attrs} aria-pressed="${on}">${on ? ic('check') : ''}</button>`;
const bar = (v, max, cls = '') => `<div class="bar"><i class="${cls}" style="width:${Math.max(0, Math.min(100, max ? v / max * 100 : 0))}%"></i></div>`;
function ring(p, size = 150, label = '', sub = '') {
  const r = 62, c = 2 * Math.PI * r;
  return `<div class="ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="${r}" stroke="var(--card2)" stroke-width="12" fill="none"/><circle cx="75" cy="75" r="${r}" stroke="var(--acc)" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}" style="transition:stroke-dashoffset .6s"/></svg><div class="c"><div><div class="num">${label}</div><div class="sub">${sub}</div></div></div></div>`;
}

/* ========== INICIO ========== */
function vHome() {
  const now = new Date(), k = todayK(), d = dayRO(k), type = dayType(k), p = planFor(now), tg = target(type);
  const h = now.getHours(); const greet = h < 6 ? 'Buenas noches' : h < 14 ? 'Buenos días' : h < 21 ? 'Buenas tardes' : 'Buenas noches';
  const hs = habitState(k), c = consumed(k);
  const w = p.w && S.workouts[p.w];
  const nm = nextMeal(now);
  const dateStr = `${DAYS[dow(now)]}, ${now.getDate()} de ${MONTHS[now.getMonth()]}`;
  const dn = daysBetween(S.profile.start, k) + 1, total = Math.round(S.profile.months * 30.4);
  const act = S.active;
  // semana
  const mon = mondayOf(now); let planned = 0, doneW = 0, cardioPl = 0, cardioDone = 0;
  const wk = [...Array(7)].map((_, i) => { const dd = addDays(mon, i), kk = key(dd), pl = S.plan[i]; const tr = pl.w && S.workouts[pl.w]; if (tr) planned++; const ok = sessionOn(kk).length > 0; if (ok) doneW++; if (pl.cardio) cardioPl++; if (cardioOn(kk)) cardioDone++;
    return `<div style="text-align:center"><div class="sub" style="font-size:11px">${DAYS_S[i]}</div><div style="width:34px;height:34px;margin:4px auto 0;border-radius:11px;display:grid;place-items:center;${ok ? 'background:var(--acc);color:#fff' : kk === k ? 'border:2px solid var(--acc)' : 'background:var(--card2)'};${tr ? '' : 'opacity:.55'}">${ok ? ic('check') : `<span style="font-size:12px">${dd.getDate()}</span>`}</div></div>`; }).join('');
  return hdr(`Hola, ${esc(S.profile.name)}`, `${dateStr} · día ${dn} de ${total}`, `<button class="ib" data-a="tab" data-v="settings" aria-label="Ajustes">${ic('gear')}</button>`) +
  `<div class="card hero"><div class="row" style="gap:16px">${ring(hs.pct, 140, `${hs.done}/${hs.total}`, 'hábitos hoy')}
    <div style="flex:1"><span class="pill ${type === 'train' ? 'acc' : ''}">${type === 'train' ? 'Día de entreno' : 'Día de descanso'}</span>
    <h2 style="font-size:22px;margin:8px 0 2px;display:block">${esc(w ? w.name : p.l || 'Descanso')}</h2>
    <div class="sub">${p.cardio ? `+ ${p.cardio} min de cardio` : esc(p.cn || '')}</div>
    ${act ? `<button class="btn pri sm" style="margin-top:12px" data-a="tab" data-v="train">${ic('play')} Continuar sesión</button>` : w ? `<button class="btn pri sm" style="margin-top:12px" data-a="startW" data-v="${p.w}">${ic('play')} Iniciar entreno</button>` : `<button class="btn sm" style="margin-top:12px" data-a="restDone">${hs.out.train ? ic('check') + ' Descanso cumplido' : 'Marcar descanso cumplido'}</button>`}
    </div></div>
    <p class="note">El anillo cuenta solo los hábitos que de verdad has cumplido hoy (${hs.done} de ${hs.total}).</p></div>
  <div class="g2">
    <div class="tile" data-a="tab" data-v="food" tabindex="0"><div class="lbl">${ic('flame')} Calorías</div><div class="num">${fmt(c.kcal)}<span class="sub"> / ${fmt(tg.kcal)}</span></div>${bar(c.kcal, tg.kcal, c.kcal > tg.kcal * 1.05 ? 'over' : '')}</div>
    <div class="tile" data-a="tab" data-v="food" tabindex="0"><div class="lbl">Proteína</div><div class="num">${fmt(c.p)}<span class="sub"> / ${fmt(tg.p)} g</span></div>${bar(c.p, tg.p, c.p >= tg.p * .95 ? 'ok' : '')}</div>
    <div class="tile" data-a="quick" data-v="steps" tabindex="0"><div class="lbl">${ic('steps')} Pasos</div><div class="num">${d.steps != null ? fmt(d.steps) : '—'}<span class="sub"> / ${fmt(S.targets.steps)}</span></div>${bar(d.steps || 0, S.targets.steps, d.steps >= S.targets.steps ? 'ok' : '')}</div>
    <div class="tile" data-a="quick" data-v="sleep" tabindex="0"><div class="lbl">${ic('bed')} Sueño</div><div class="num">${d.sleep != null ? fmt(d.sleep, 1) + ' h' : '—'}<span class="sub"> / ${S.targets.sleepGoal} h</span></div>${bar(d.sleep || 0, S.targets.sleepGoal, hs.out.sleep ? 'ok' : '')}</div>
  </div>
  ${nm ? `<div class="card" data-a="tab" data-v="food" style="cursor:pointer;margin-top:12px"><div class="meal"><img src="${esc(nm.m.img || '')}" alt="" onerror="this.style.visibility='hidden'"><div style="flex:1"><div class="sub">Próxima comida · ${esc(nm.m.t)}${nm.tomorrow ? ' (mañana)' : ''}</div><b>${esc(nm.m.title)}</b><div class="sub">${fmt(mealMacros(nm.m, nm.k, dayType(nm.k)).kcal)} kcal · ${fmt(mealMacros(nm.m, nm.k, dayType(nm.k)).p)} g proteína</div></div>${ic('chev')}</div></div>` : ''}
  <div class="card"><h2>Esta semana <span class="pill">${doneW}/${planned} entrenos · ${cardioDone}/${cardioPl} cardio</span></h2><div class="g4" style="grid-template-columns:repeat(7,minmax(0,1fr))">${wk}</div></div>
  <div class="card"><h2>Hábitos de hoy <button class="btn sm ghost" data-a="tab" data-v="goals">Ver todo</button></h2><div class="list">${habitRows(k, hs).slice(0, 8).join('')}</div></div>
  <div class="card"><h2>Horario de hoy <button class="btn sm ghost" data-a="editSchedule">${ic('edit')} Editar</button></h2>${scheduleList()}</div>`;
}
function nextMeal(now) {
  const mins = now.getHours() * 60 + now.getMinutes(), k = todayK(), d = dayRO(k);
  const sorted = [...S.menu].sort((a, b) => toMin(a.t) - toMin(b.t));
  const m = sorted.find(x => !(d.meals && d.meals[x.id]) && toMin(x.t) + 90 >= mins) || sorted.find(x => !(d.meals && d.meals[x.id]));
  if (m) return {m, k};
  const t = key(addDays(now, 1)); return sorted[0] ? {m:sorted[0], k:t, tomorrow:true} : null;
}
function scheduleList() {
  const now = new Date(), mins = now.getHours() * 60 + now.getMinutes();
  const items = [...S.schedule].sort((a, b) => ((toMin(a.t) - 360 + 1440) % 1440) - ((toMin(b.t) - 360 + 1440) % 1440));
  let curIdx = -1; items.forEach((x, i) => { if (((toMin(x.t) - 360 + 1440) % 1440) <= ((mins - 360 + 1440) % 1440)) curIdx = i; });
  return `<div>${items.map((x, i) => `<div class="row" style="padding:7px 0;${i < curIdx ? 'opacity:.45' : ''}"><b class="num" style="width:58px;font-size:15px;${i === curIdx ? 'color:var(--acc)' : ''}">${esc(x.t)}</b><span>${esc(x.a)}</span></div>`).join('')}</div>`;
}
function habitRows(k, hs) {
  const d = dayRO(k), type = dayType(k), c = consumed(k), tg = target(type), lim = reelsLimit(k);
  const info = {
    nutri: `${S.menu.filter(m => d.meals && d.meals[m.id]).length}/${S.menu.length} comidas marcadas`,
    prot: `${fmt(c.p)} de ${tg.p} g`,
    train: type === 'train' ? (hs.out.train ? 'Sesión registrada' : 'Pendiente') : 'Día de descanso: márcalo al terminar el día',
    steps: d.steps != null ? `${fmt(d.steps)} de ${fmt(S.targets.steps)}` : 'Toca para registrar',
    sleep: d.sleep != null ? `${fmt(d.sleep, 1)} h` : 'Toca para registrar',
    screen: d.screen != null ? `${fmtMin(d.screen)} de ${fmtMin(lim.min)}` : `Límite: ${fmtMin(lim.min)} · toca para registrar`,
    am: '', pm: ''
  };
  const act = {nutri:'tab" data-v="food', prot:'tab" data-v="food', train:type === 'train' ? 'tab" data-v="train' : 'restDone', steps:'quick" data-v="steps', sleep:'quick" data-v="sleep', screen:'quick" data-v="screen', am:'habit" data-v="am', pm:'habit" data-v="pm'};
  return HABITS.map(h => `<div class="li" data-a="${act[h.id]}" data-k="${k}" role="button" tabindex="0"><span class="chk ${hs.out[h.id] ? 'on' : ''} ${h.auto ? 'auto' : ''}">${hs.out[h.id] ? ic('check') : ''}</span><div class="t"><b>${esc(h.id === 'prot' ? `≈ ${tg.p} g de proteína` : h.id === 'steps' ? `${fmt(S.targets.steps)} pasos` : h.id === 'sleep' ? `Dormir ${S.targets.sleepMin}-${S.targets.sleepMax} h` : h.l)}</b>${info[h.id] ? `<span class="sub">${esc(info[h.id])}</span>` : ''}</div>${h.auto ? '<span class="pill">auto</span>' : ''}</div>`);
}

/* ========== OBJETIVOS ========== */
function vGoals() {
  const k = ui.sub.goalsDay || todayK(), d = dayRO(k), hs = habitState(k);
  const isToday = k === todayK(); const lim = reelsLimit(k), bt = bedTarget(k);
  const seg = ui.sub.goals || 'dia';
  let body = '';
  if (seg === 'dia') {
    body = `<div class="card"><div class="row sp"><button class="ib sm" data-a="goalsDay" data-v="-1" aria-label="Día anterior">${ic('back')}</button><b>${isToday ? 'Hoy' : esc(DAYS[dow(parseKey(k))] + ' ' + parseKey(k).getDate() + '/' + (parseKey(k).getMonth() + 1))}</b><button class="ib sm" data-a="goalsDay" data-v="1" ${isToday ? 'disabled style="opacity:.3"' : ''} aria-label="Día siguiente">${ic('chev')}</button></div>
      <div class="row" style="margin:12px 0">${ring(hs.pct, 96, `${Math.round(hs.pct * 100)}%`, '')}<div class="sub">Cumplimiento calculado con lo que has registrado y marcado. Los hábitos “auto” se completan solos con tus datos.</div></div>
      <div class="list">${habitRows(k, hs).join('')}</div></div>
      <div class="card"><h2>Registro rápido</h2><div class="g2">
        <label class="f"><span>Pasos</span><input inputmode="numeric" data-c="dayf" data-f="steps" data-k="${k}" value="${d.steps ?? ''}" placeholder="0"></label>
        <label class="f"><span>Sueño (horas)</span><input inputmode="decimal" data-c="dayf" data-f="sleep" data-k="${k}" value="${d.sleep ?? ''}" placeholder="7,5"></label>
        <label class="f"><span>Reels (minutos)</span><input inputmode="numeric" data-c="dayf" data-f="screen" data-k="${k}" value="${d.screen ?? ''}" placeholder="0"></label>
        <label class="f"><span>Me acosté a las</span><input type="time" data-c="dayf" data-f="bedAt" data-k="${k}" value="${esc(d.bedAt || '')}"></label>
        <label class="f"><span>Agua (litros)</span><input inputmode="decimal" data-c="dayf" data-f="water" data-k="${k}" value="${d.water ?? ''}" placeholder="${S.settings.water}"></label>
        <label class="f"><span>Energía (1-5)</span><input inputmode="numeric" data-c="dayf" data-f="energy" data-k="${k}" value="${d.energy ?? ''}" placeholder="—"></label>
      </div><div class="row">${chk(!!(d.h && d.h.crea), 'habit', `data-v="crea" data-k="${k}"`)}<span>Creatina ${S.settings.creatine} g (opcional)</span></div>
      <p class="note">El tiempo de pantalla se introduce a mano: la app no puede leer “Tiempo de uso” de iOS. Míralo en Ajustes › Tiempo de uso y cópialo aquí.</p></div>`;
  } else if (seg === 'semana') {
    body = weeklyGoals();
  } else if (seg === 'reels') {
    body = reelsView();
  } else if (seg === 'sueno') {
    body = sleepView();
  } else body = longView();
  return hdr('Objetivos', 'Disciplina diaria, sin castigarte por un mal día') +
    `<div class="seg">${[['dia','Día'],['semana','Semana'],['reels','Reels'],['sueno','Sueño'],['largo','Metas']].map(([v, l]) => `<button class="${seg === v ? 'on' : ''}" data-a="sub" data-s="goals" data-v="${v}">${l}</button>`).join('')}</div>` + body + (seg === 'dia' ? calendarCard() : '');
}
function weekKeys(ref = new Date()) { const m = mondayOf(ref); return [...Array(7)].map((_, i) => key(addDays(m, i))); }
function weeklyGoals() {
  const ks = weekKeys(), wid = key(mondayOf(new Date()));
  const trains = ks.filter(k => sessionOn(k).length).length, cardio = ks.filter(cardioOn).length;
  const restOk = ks.filter(k => !isTrain(parseKey(k)) && dayRO(k).h && dayRO(k).h.train).length;
  const shopOk = !!(dayRO(wid).wShop), prepSun = !!(dayRO(wid).wPrepS), prepWed = !!(dayRO(wid).wPrepW), rev = S.reviews.some(r => r.week === wid);
  const sl = ks.map(k => dayRO(k).sleep).filter(x => x != null); const avgSl = sl.length ? sl.reduce((a, b) => a + b, 0) / sl.length : null;
  const prevSl = weekKeys(addDays(new Date(), -7)).map(k => dayRO(k).sleep).filter(x => x != null); const prevAvg = prevSl.length ? prevSl.reduce((a, b) => a + b, 0) / prevSl.length : null;
  const row = (on, l, s, a = '', auto = true) => `<div class="li" ${a}>${auto ? `<span class="chk auto ${on ? 'on' : ''}">${on ? ic('check') : ''}</span>` : chk(on, a.match(/data-a="([^"]+)"/)?.[1] || '', a)}<div class="t"><b>${l}</b><span class="sub">${s}</span></div></div>`;
  return `<div class="card"><h2>Semana del ${parseKey(ks[0]).getDate()} de ${MONTHS[parseKey(ks[0]).getMonth()]}</h2><div class="list">
    ${row(trains >= 5, 'Cinco entrenamientos de fuerza', `${trains} de 5 ${bar(trains, 5)}`)}
    ${row(cardio >= 3, 'Tres sesiones de cardio', `${cardio} de 3 ${bar(cardio, 3)}`)}
    ${row(restOk >= 2, 'Cumplir los dos días de recuperación', `${restOk} de 2 marcados`)}
    ${row(shopOk, 'Organizar la compra semanal', 'Márcalo cuando la tengas hecha', `data-a="wflag" data-v="wShop" data-k="${wid}"`, false)}
    ${row(prepSun && prepWed, 'Preparar las comidas (domingo y miércoles)', `Domingo ${prepSun ? '✓' : '—'} · Miércoles ${prepWed ? '✓' : '—'}`, '', true)}
    <div class="row" style="padding:0 0 10px 40px;gap:8px"><button class="btn sm ${prepSun ? 'pri' : ''}" data-a="wflagB" data-v="wPrepS" data-k="${wid}">Domingo</button><button class="btn sm ${prepWed ? 'pri' : ''}" data-a="wflagB" data-v="wPrepW" data-k="${wid}">Miércoles</button></div>
    ${row(rev, 'Revisar mi evolución', rev ? 'Revisión semanal hecha' : 'Se hace el domingo en Progreso', `data-a="goReview"`)}
    ${row(avgSl != null && prevAvg != null && avgSl > prevAvg, 'Mejorar progresivamente mi descanso', avgSl != null ? `Media: ${fmt(avgSl, 1)} h${prevAvg != null ? ` (semana pasada ${fmt(prevAvg, 1)} h)` : ''}` : 'Registra tus horas de sueño')}
  </div></div>`;
}
function reelsView() {
  const k = todayK(), lim = reelsLimit(k), wi = weekIndex(k);
  const ks = weekKeys(); const vals = ks.map(x => dayRO(x).screen ?? null);
  const logged = vals.filter(v => v != null); const avg = logged.length ? logged.reduce((a, b) => a + b, 0) / logged.length : null;
  const last28 = [...Array(28)].map((_, i) => key(addDays(new Date(), i - 27)));
  return `<div class="card"><h2>Límite actual <span class="pill acc">Semana ${wi}</span></h2><div class="row sp"><div><div class="num" style="font-size:34px;font-weight:800">${fmtMin(lim.min)}</div><div class="sub">${esc(lim.l)} · punto de partida: ${fmtMin(S.reels[0].min)}/día</div></div></div>
    <div style="margin-top:12px">${chart('bars', {labels:ks.map((x, i) => DAYS_S[i]), vals, limit:lim.min, unit:'min'}, 170)}</div>
    <p class="sub">${avg != null ? `Media esta semana: ${fmtMin(Math.round(avg))} (${logged.length} días registrados)` : 'Sin registros esta semana todavía.'}</p>
    <label class="f"><span>Minutos de reels hoy</span><input inputmode="numeric" data-c="dayf" data-f="screen" data-k="${k}" value="${dayRO(k).screen ?? ''}" placeholder="Tiempo de uso de iOS"></label></div>
  <div class="card"><h2>Últimas 4 semanas</h2>${chart('line', {labels:last28.map(x => parseKey(x).getDate() + ''), series:[{vals:last28.map(x => dayRO(x).screen ?? null)}], limitLine:last28.map(x => reelsLimit(x).min), unit:'min'}, 170)}</div>
  <div class="card"><h2>Plan de reducción <button class="btn sm ghost" data-a="editReels">${ic('edit')} Ajustar</button></h2><table class="t"><tbody>${S.reels.map(r => `<tr style="${r.w > 0 && reelsLimit(k) === r ? 'color:var(--acc2);font-weight:600' : ''}"><td>${esc(r.l)}</td><td class="r nw">${fmtMin(r.min)}</td></tr>`).join('')}</tbody></table>
  <p class="note">Si una etapa se hace muy cuesta arriba, ajústala: es mejor bajar más despacio que abandonar. No hay acceso automático a Tiempo de uso; el registro es manual.</p></div>`;
}
function sleepView() {
  const k = todayK(), bt = bedTarget(k);
  const last14 = [...Array(14)].map((_, i) => key(addDays(new Date(), i - 13)));
  return `<div class="card"><h2>Esta noche <span class="pill acc">Etapa ${bt.i + 1} de ${bt.n}</span></h2><div class="row" style="gap:20px"><div><div class="sub">Acostarte</div><div class="num" style="font-size:32px;font-weight:800">${esc(bt.t)}</div></div><div><div class="sub">Despertar</div><div class="num" style="font-size:32px;font-weight:800">${esc(S.targets.wake)}</div></div></div>
    <p class="sub">Objetivo final: ${S.targets.sleepGoal} h de sueño, acostándote a la ${esc(S.bed[S.bed.length - 1].t)}.</p></div>
  <div class="card"><h2>Horas dormidas · 14 días</h2>${chart('bars', {labels:last14.map(x => parseKey(x).getDate() + ''), vals:last14.map(x => dayRO(x).sleep ?? null), limit:S.targets.sleepGoal, unit:'h', goodAbove:true}, 170)}</div>
  <div class="card"><h2>Etapas <button class="btn sm ghost" data-a="editBed">${ic('edit')} Ajustar</button></h2><table class="t"><tbody>${S.bed.map((b, i) => `<tr style="${i === bt.i ? 'color:var(--acc2);font-weight:600' : ''}"><td>${i === S.bed.length - 1 ? 'Objetivo' : 'Etapa ' + (i + 1)}</td><td>${i === S.bed.length - 1 ? 'en adelante' : b.weeks + ' semanas'}</td><td class="r">${esc(b.t)}</td></tr>`).join('')}</tbody></table></div>`;
}
function longView() {
  const dn = daysBetween(S.profile.start, todayK()) + 1, total = Math.round(S.profile.months * 30.4);
  return `<div class="card"><h2>Proyecto de ${S.profile.months} meses</h2><div class="sub">Día ${dn} de ${total} · empezó el ${parseKey(S.profile.start).getDate()} de ${MONTHS[parseKey(S.profile.start).getMonth()]}</div><div style="margin-top:8px">${bar(dn, total)}</div>
    <p class="note">Sin peso final obligatorio: el progreso se mide con fuerza, cintura, recuperación y composición.</p></div>
  <div class="card"><h2>Metas a largo plazo</h2><div class="list">${S.longGoals.map(g => `<div class="li">${chk(g.done, 'lgToggle', `data-id="${g.id}"`)}<div class="t">${esc(g.t)}</div><button class="ib sm" data-a="lgDel" data-id="${g.id}" aria-label="Borrar">${ic('trash')}</button></div>`).join('') || '<div class="empty">Sin metas</div>'}</div>
  <form class="row" data-form="lgAdd" style="margin-top:10px"><input name="t" placeholder="Nueva meta" required><button class="btn pri">${ic('plus')}</button></form></div>`;
}
function calendarCard() {
  const ref = ui.sub.calM ? parseKey(ui.sub.calM) : new Date(); const y = ref.getFullYear(), m = ref.getMonth();
  const first = new Date(y, m, 1), n = new Date(y, m + 1, 0).getDate(), off = dow(first), tk = todayK();
  let cells = DAYS_S.map(x => `<div class="h">${x}</div>`).join('') + '<div style="background:none"></div>'.repeat(off);
  let good = 0, tracked = 0;
  for (let i = 1; i <= n; i++) { const k = key(new Date(y, m, i)); if (k > tk || k < S.profile.start) { cells += `<div style="opacity:.35">${i}</div>`; continue; }
    const p = habitState(k).pct; tracked++; if (p >= .6) good++;
    cells += `<div data-a="calDay" data-k="${k}" style="cursor:pointer;background:${p === 0 ? 'var(--card2)' : `color-mix(in srgb, var(--acc) ${Math.round(20 + p * 80)}%, var(--card2))`};color:${p > .4 ? '#fff' : 'var(--mute)'};${k === tk ? 'outline:2px solid var(--acc2)' : ''}">${i}</div>`; }
  return `<div class="card"><h2><button class="ib sm" data-a="calM" data-v="-1" aria-label="Mes anterior">${ic('back')}</button><span>${MONTHS[m][0].toUpperCase() + MONTHS[m].slice(1)} ${y}</span><button class="ib sm" data-a="calM" data-v="1" aria-label="Mes siguiente">${ic('chev')}</button></h2><div class="cal">${cells}</div>
    <div class="g3" style="margin-top:12px"><div class="tile"><div class="num">${streak()}</div><div class="lbl">días de racha</div></div><div class="tile"><div class="num">${tracked ? Math.round(good / tracked * 100) : 0}%</div><div class="lbl">días buenos del mes</div></div><div class="tile"><div class="num">${good}</div><div class="lbl">días ≥ 60 %</div></div></div>
    <p class="note">Un día es “bueno” con el 60 % de hábitos. La racha perdona un día flojo por semana.</p></div>`;
}
/* ========== ENTRENO ========== */
function vTrain() {
  if (S.active) return vSession();
  const seg = ui.sub.train || 'semana';
  let body = '';
  if (seg === 'semana') body = trainWeek();
  else if (seg === 'historial') body = trainHistory();
  else body = trainRecords();
  return hdr('Entrenamiento', S.settings.adapt ? 'Modo adaptación activo: −1 serie en ejercicios de 3-4 series' : '5 días de fuerza · 2 de recuperación') +
    `<div class="seg">${[['semana','Semana'],['historial','Historial'],['records','Récords']].map(([v, l]) => `<button class="${seg === v ? 'on' : ''}" data-a="sub" data-s="train" data-v="${v}">${l}</button>`).join('')}</div>` + body;
}
function trainWeek() {
  const now = new Date(), ti = dow(now), mon = mondayOf(now);
  const sel = ui.sub.trainDay ?? ti; const p = S.plan[sel], w = p.w && S.workouts[p.w];
  const vol = weeklyVolume();
  return `<div class="card"><div class="list">${S.plan.map((pl, i) => { const wk = pl.w && S.workouts[pl.w]; const k = key(addDays(mon, i)); const done = sessionOn(k).length > 0;
    return `<div class="li" data-a="trainDay" data-v="${i}" style="${i === sel ? 'margin:0 -8px;padding:12px 8px;background:var(--card2);border-radius:12px' : ''}"><b style="width:86px;${i === ti ? 'color:var(--acc)' : ''}">${DAYS[i]}</b><div class="t"><b>${esc(wk ? wk.name : pl.l || 'Descanso')}</b><span class="sub">${pl.cardio ? `+ ${pl.cardio} min cardio` : esc(pl.cn || '')}</span></div>${done ? `<span class="chk on">${ic('check')}</span>` : wk ? `<span class="ib sm" style="background:var(--accbg);color:var(--acc);border:0">${ic('play')}</span>` : `<span class="ib sm" style="border:0">${ic('walk')}</span>`}</div>`; }).join('')}</div></div>
  ${w ? `<div class="card"><h2>${esc(w.name)} <span class="pill">${w.ex.reduce((a, e) => a + effSets(e.sets), 0)} series</span></h2>
    <div class="list">${w.ex.map(e => { const last = lastSetsFor(e.name); const sg = suggestion(e.name, e.reps, e.load);
      return `<div class="li" data-a="exInfo" data-v="${esc(e.name)}"><div class="t"><b>${esc(e.name)}</b><span class="sub">${effSets(e.sets)} × ${esc(e.reps)} · ${esc(MUSCLES[e.m] || e.m)} · ${esc(LOAD_S[e.load] || 'kg')}${last ? ` · última: ${last.sets.map(s => `${fmt(num(s.w), 1)}×${s.r}`).join(', ')}` : ''}</span>${sg ? `<span class="pill ok" style="margin-top:4px">${ic('up')} ${esc(sg)}</span>` : ''}</div>${ic('info')}</div>`; }).join('')}</div>
    ${p.cardio ? `<p class="sub">Después: ${p.cardio} min de ${esc(S.cardio.mode.toLowerCase())}, ${esc(S.cardio.speed)}, inclinación ${esc(S.cardio.incline)}. Ritmo que te deje hablar.</p>` : ''}
    <div class="g2" style="margin-top:8px"><button class="btn" data-a="editW" data-v="${p.w}">${ic('edit')} Editar rutina</button><button class="btn pri" data-a="startW" data-v="${p.w}">${ic('play')} Iniciar</button></div></div>`
  : `<div class="card"><h2>${esc(p.l || 'Descanso')}</h2><ul class="sub" style="margin:0;padding-left:18px"><li>Pasear (${fmt(S.targets.steps)} pasos)</li><li>Recuperación muscular</li><li>Mantener la proteína: ${S.targets.rest.p} g</li><li>Priorizar el descanso</li></ul>
    <div class="g2" style="margin-top:12px"><button class="btn" data-a="logCardioRest">${ic('walk')} Registrar paseo/cardio</button><button class="btn" data-a="startFree">${ic('play')} Sesión libre</button></div></div>`}
  <div class="card"><h2>Volumen directo semanal</h2><div class="g3">${Object.keys(MUSCLES).filter(m => vol[m]).map(m => `<div class="tile"><div class="num">${vol[m]}</div><div class="lbl">${MUSCLES[m]}</div></div>`).join('')}</div><p class="note">Calculado automáticamente con tu rutina actual${S.settings.adapt ? ' (con modo adaptación)' : ''}. No incluye el trabajo indirecto de los compuestos.</p></div>
  <div class="card"><div class="row sp"><div><h3>Modo adaptación</h3><div class="sub">Primeras 2 semanas o si duermes poco: −1 serie en ejercicios de 3-4 series.</div></div><button class="chk ${S.settings.adapt ? 'on' : ''}" data-a="toggleAdapt" aria-pressed="${S.settings.adapt}">${S.settings.adapt ? ic('check') : ''}</button></div></div>
  <div class="card"><h2>Metodología</h2><ul class="sub" style="margin:0;padding-left:18px;line-height:1.7"><li>Calentamiento general 5 min + series de aproximación en lo pesado</li><li>Descanso: 2-3 min compuestos · 1-2 min aislamiento</li><li>Intensidad: 1-2 repeticiones en reserva (RIR)</li><li>Técnica controlada, recorrido completo cuando sea cómodo</li><li>60-80 min de fuerza · mantener 6-8 semanas antes de grandes cambios</li><li><b>Doble progresión:</b> cuando completes el máximo del rango en todas las series con buena técnica, sube ligeramente el peso</li></ul></div>`;
}
function trainHistory() {
  const list = S.sessions.filter(s => s.endedAt).slice().reverse();
  if (!list.length) return `<div class="card empty">Todavía no hay sesiones. Cuando termines tu primer entreno aparecerá aquí con su resumen.</div>`;
  return `<div class="card"><div class="list">${list.map(s => { const st = sessStats(s); const d = parseKey(s.date); return `<div class="li" data-a="sessView" data-id="${s.id}"><div class="t"><b>${esc(s.title)}</b><span class="sub">${DAYS[dow(d)]} ${d.getDate()}/${d.getMonth() + 1} · ${fmtDur(st.dur)} · ${st.sets} series · ${fmt(st.vol)} kg</span></div>${ic('chev')}</div>`; }).join('')}</div></div>`;
}
function trainRecords() {
  const pr = prs(); const names = allExNames();
  if (!names.length) return `<div class="card empty">Los récords personales y los gráficos por ejercicio aparecerán cuando registres series.</div>`;
  const sel = ui.progEx && names.includes(ui.progEx) ? ui.progEx : names[0]; const h = exHistory(sel);
  return `<div class="card"><h2>Evolución por ejercicio</h2><select data-c="progEx">${names.map(n => `<option ${n === sel ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>
    <div style="margin-top:10px">${chart('line', {labels:h.map(x => parseKey(x.date).getDate() + '/' + (parseKey(x.date).getMonth() + 1)), series:[{vals:h.map(x => r1(x.best)), name:'1RM estimado'}, {vals:h.map(x => x.top), name:'Peso máximo', dash:1}], unit:'kg'}, 190)}</div>
    <div class="legend"><span><i style="background:var(--acc)"></i>1RM estimado (Epley)</span><span><i style="background:var(--mute)"></i>Peso máximo usado</span></div></div>
  <div class="card"><h2>Récords personales</h2><table class="t"><thead><tr><th>Ejercicio</th><th class="r">Máx.</th><th class="r">1RM est.</th></tr></thead><tbody>${pr.map(x => `<tr><td>${esc(x.n)}<div class="sub">${parseKey(x.topDate).getDate()}/${parseKey(x.topDate).getMonth() + 1}</div></td><td class="r nw">${fmt(x.top, 1)} kg</td><td class="r nw">${fmt(x.e1, 1)} kg</td></tr>`).join('')}</tbody></table>
  <p class="note">En ejercicios con mancuernas el peso es por mancuerna; con barra, el total incluida la barra.</p></div>`;
}
function newSession(wid, free) {
  const w = S.workouts[wid]; const now = Date.now();
  return {id:uid(), wid:wid || '', date:todayK(), title:w ? w.name : 'Sesión libre', startedAt:now, pausedAt:null, pausedMs:0, endedAt:null, notes:'',
    ex:(w ? w.ex : []).map(e => { const last = lastSetsFor(e.name); const n = effSets(e.sets);
      return {id:uid(), name:e.name, m:e.m, load:e.load, comp:e.comp, reps:e.reps, note:'', sets:[...Array(n)].map((_, i) => ({w:last && last.sets[Math.min(i, last.sets.length - 1)] ? last.sets[Math.min(i, last.sets.length - 1)].w : '', r:'', rir:'', done:false}))}; }),
    cardio:(() => { const tp = S.plan[dow(new Date())] || {}; const pl = tp.w === wid ? tp : S.plan.find(p => p.w === wid) || {}; return w && pl.cardio ? {min:'', speed:'', incline:'', feel:'', planned:pl.cardio} : null; })()};
}
function sessElapsed(s) { const end = s.endedAt || s.pausedAt || Date.now(); return end - s.startedAt - (s.pausedMs || 0); }
function sessStats(s) { let sets = 0, vol = 0; for (const e of s.ex) for (const t of e.sets) if (t.done) { sets++; vol += (num(t.w) || 0) * (num(t.r) || 0) * (e.load === 'mancuerna' ? 2 : 1); } return {sets, vol, dur:sessElapsed(s)}; }
function vSession() {
  const s = S.active; const st = sessStats(s); const paused = !!s.pausedAt;
  return `<div class="hdr"><div><h1>${esc(s.title)}</h1><p><span id="elapsed" class="num">${fmtDur(sessElapsed(s))}</span> · ${st.sets} series hechas${paused ? ' · <b style="color:var(--warn)">en pausa</b>' : ''}</p></div><button class="ib" data-a="pauseS" aria-label="${paused ? 'Continuar' : 'Pausar'}">${ic(paused ? 'play' : 'pause')}</button></div>
  ${s.ex.map((e, i) => exCard(e, i, s)).join('')}
  <button class="btn full" data-a="addEx" style="margin-bottom:12px">${ic('plus')} Añadir ejercicio</button>
  ${s.cardio ? `<div class="card"><h2>Cardio ${s.cardio.planned ? `<span class="pill">${s.cardio.planned} min previstos</span>` : ''}</h2><div class="g3">
    <label class="f"><span>Minutos</span><input inputmode="decimal" data-c="cardio" data-f="min" value="${esc(s.cardio.min)}" placeholder="20"></label>
    <label class="f"><span>km/h</span><input inputmode="decimal" data-c="cardio" data-f="speed" value="${esc(s.cardio.speed)}" placeholder="5"></label>
    <label class="f"><span>Inclin. %</span><input inputmode="decimal" data-c="cardio" data-f="incline" value="${esc(s.cardio.incline)}" placeholder="8"></label></div>
    <label class="f"><span>Sensaciones</span><input data-c="cardio" data-f="feel" value="${esc(s.cardio.feel)}" placeholder="Podía hablar, cómodo…"></label></div>` : `<button class="btn full" data-a="addCardio" style="margin-bottom:12px">${ic('walk')} Añadir cardio</button>`}
  <div class="card"><label class="f"><span>Observaciones de la sesión</span><textarea data-c="sessNote" placeholder="Energía, molestias, técnica…">${esc(s.notes)}</textarea></label></div>
  <div class="g2"><button class="btn danger" data-a="discardS">Descartar</button><button class="btn pri" data-a="finishS">${ic('stop')} Finalizar</button></div>`;
}
function exCard(e, i, s) {
  const last = lastSetsFor(e.name, s.id); const sg = suggestion(e.name, e.reps, e.load); const lu = LOAD_S[e.load] || 'kg';
  return `<div class="card"><div class="row sp" style="align-items:flex-start"><div style="flex:1"><h3>${esc(e.name)}</h3><div class="sub">${e.sets.length} × ${esc(e.reps)} · RIR 1-2 · ${esc(MUSCLES[e.m] || '')}</div>
    ${last ? `<div class="sub">Última vez: ${last.sets.map(t => `${fmt(num(t.w), 1)}×${esc(t.r)}`).join(' · ')} ${esc(lu)}</div>` : '<div class="sub">Primera vez registrada</div>'}
    ${sg ? `<span class="pill ok" style="margin-top:4px">${ic('up')} ${esc(sg)}</span>` : ''}</div>
    <button class="ib sm" data-a="exMenu" data-i="${i}" aria-label="Opciones">${ic('edit')}</button></div>
  <div class="sethd" style="margin-top:10px"><span>#</span><span>${esc(lu)}</span><span>reps</span><span>RIR</span><span></span></div>
  ${e.sets.map((t, j) => `<div class="set ${t.done ? 'done' : ''}"><span class="n">${j + 1}</span><input inputmode="decimal" data-c="set" data-i="${i}" data-j="${j}" data-f="w" value="${esc(t.w)}" placeholder="kg" aria-label="Peso serie ${j + 1}"><input inputmode="numeric" data-c="set" data-i="${i}" data-j="${j}" data-f="r" value="${esc(t.r)}" placeholder="${esc(e.reps)}" aria-label="Repeticiones serie ${j + 1}"><input inputmode="numeric" data-c="set" data-i="${i}" data-j="${j}" data-f="rir" value="${esc(t.rir)}" placeholder="1-2" aria-label="RIR serie ${j + 1}">${chk(t.done, 'setDone', `data-i="${i}" data-j="${j}" aria-label="Serie ${j + 1} completada"`)}</div>`).join('')}
  <div class="row" style="gap:8px;margin-top:4px"><button class="btn sm" data-a="addSet" data-i="${i}">${ic('plus')} Serie</button><button class="btn sm" data-a="delSet" data-i="${i}" ${e.sets.length ? '' : 'disabled'}>${ic('minus')} Serie</button><span style="flex:1"></span><button class="btn sm ghost" data-a="rest" data-v="${e.comp ? S.settings.restComp : S.settings.restIso}">${ic('clock')} ${fmtDur((e.comp ? S.settings.restComp : S.settings.restIso) * 1000)}</button></div>
  ${e.note ? `<p class="sub" style="margin:8px 0 0">📝 ${esc(e.note)}</p>` : ''}</div>`;
}
function sessSummary(s, justDone) {
  const st = sessStats(s); const newPR = [];
  for (const e of s.ex) { const ds = e.sets.filter(t => t.done && num(t.w) != null); if (!ds.length) continue; const top = Math.max(...ds.map(t => num(t.w)));
    const prev = S.sessions.filter(x => x.id !== s.id && x.endedAt && x.startedAt < s.startedAt).flatMap(x => x.ex.filter(y => y.name === e.name).flatMap(y => y.sets.filter(t => t.done).map(t => num(t.w) || 0)));
    if (prev.length && top > Math.max(...prev)) newPR.push(`${e.name}: ${fmt(top, 1)} kg`); }
  return `<h2>${justDone ? '¡Sesión terminada!' : esc(s.title)}</h2><div class="sub">${esc(s.title)} · ${parseKey(s.date).getDate()}/${parseKey(s.date).getMonth() + 1}</div>
  <div class="g3" style="margin:12px 0"><div class="tile"><div class="num">${fmtDur(st.dur)}</div><div class="lbl">duración</div></div><div class="tile"><div class="num">${st.sets}</div><div class="lbl">series</div></div><div class="tile"><div class="num">${fmt(st.vol)}</div><div class="lbl">kg de volumen</div></div></div>
  ${newPR.length ? `<div class="accbox" style="margin-bottom:12px"><b>${ic('star')} Nuevos récords</b><br>${newPR.map(esc).join('<br>')}</div>` : ''}
  <table class="t"><tbody>${s.ex.map(e => `<tr><td>${esc(e.name)}</td><td class="r sub">${e.sets.filter(t => t.done).map(t => `${fmt(num(t.w), 1)}×${esc(t.r)}${t.rir !== '' ? ` @${esc(t.rir)}` : ''}`).join('<br>') || '—'}</td></tr>`).join('')}</tbody></table>
  ${s.cardio && num(s.cardio.min) ? `<p class="sub">Cardio: ${esc(s.cardio.min)} min · ${esc(s.cardio.speed || '—')} km/h · ${esc(s.cardio.incline || '—')} % · ${esc(s.cardio.feel || '')}</p>` : ''}
  ${s.notes ? `<p class="sub">📝 ${esc(s.notes)}</p>` : ''}
  <div class="g2" style="margin-top:14px">${justDone ? '' : `<button class="btn danger" data-a="sessDel" data-id="${s.id}">${ic('trash')} Borrar</button>`}<button class="btn pri" data-a="closeSheet" style="${justDone ? 'grid-column:1/-1' : ''}">Cerrar</button></div>`;
}
/* temporizadores */
const rest = {end:0, total:0, int:null};
function startRest(sec) {
  rest.total = sec; rest.end = Date.now() + sec * 1000; unlockAudio();
  clearInterval(rest.int); rest.int = setInterval(tickRest, 250); tickRest();
}
function tickRest() {
  const el = $('#timer'); const left = rest.end - Date.now(); document.body.classList.toggle('timing', !!rest.end);
  if (!rest.end) { el.classList.remove('on'); return; }
  if (left <= 0) { beep(); clearInterval(rest.int); rest.end = 0; el.innerHTML = '<span class="num">¡A por la siguiente!</span><button data-a="restStop">OK</button>'; setTimeout(() => { if (!rest.end) el.classList.remove('on'); }, 4000); return; }
  el.classList.add('on'); el.innerHTML = `${ic('clock')}<span class="num">${fmtDur(left)}</span><button data-a="restAdd" data-v="-15">−15</button><button data-a="restAdd" data-v="15">+15</button><button data-a="restStop" aria-label="Parar">${ic('x')}</button>`;
}
let actx = null;
function unlockAudio() { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch (e) {} }
function beep() { try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); if (!actx) return; [0, .25, .5].forEach(t => { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = 880; g.gain.value = .15; o.connect(g); g.connect(actx.destination); o.start(actx.currentTime + t); o.stop(actx.currentTime + t + .15); }); } catch (e) {} }
let elInt = null;
function tickTimers() { clearInterval(elInt); if (S.active && ui.tab === 'train') elInt = setInterval(() => { const el = $('#elapsed'); if (el && S.active) el.textContent = fmtDur(sessElapsed(S.active)); }, 1000); }
/* ========== ALIMENTACIÓN ========== */
const CATS = {prot:'Proteínas', carb:'Carbohidratos', veg:'Verduras', fat:'Grasas', sup:'Suplementos', otro:'Otros'};
const qtyLabel = (fd, q) => !fd ? '' : fd.unit === 'ud' ? `${fmt(q, 1)} ud${fd.ug ? ` (${fmt(q * fd.ug)} g)` : ''}` : `${fmt(q)} g`;
function macroRow(m, tg) {
  const cell = (v, t, u, l) => { const d = v - t; const cls = Math.abs(d) <= t * 0.05 ? 'ok' : d > 0 ? 'warn' : ''; return `<div class="tile" style="padding:10px"><div class="lbl">${l}</div><div class="num" style="font-size:18px">${fmt(v)}<span class="sub">${u}</span></div><div class="sub" style="font-size:12px">obj. ${fmt(t)} · <span class="${cls ? 'pill ' + cls : ''}" style="padding:0 6px">${d > 0 ? '+' : ''}${fmt(d)}</span></div></div>`; };
  return `<div class="g4">${cell(m.kcal, tg.kcal, '', 'kcal')}${cell(m.p, tg.p, ' g', 'Proteína')}${cell(m.c, tg.c, ' g', 'Carbos')}${cell(m.f, tg.f, ' g', 'Grasas')}</div>`;
}
function vFood() {
  const seg = ui.sub.food || 'menu';
  const body = seg === 'menu' ? foodMenu() : seg === 'db' ? foodDB() : foodPrep();
  return hdr('Alimentación', 'Sencilla, repetible y alta en proteína') +
    `<div class="seg">${[['menu','Menú de hoy'],['db','Alimentos'],['prep','Preparación']].map(([v, l]) => `<button class="${seg === v ? 'on' : ''}" data-a="sub" data-s="food" data-v="${v}">${l}</button>`).join('')}</div>` + body;
}
function foodMenu() {
  const k = todayK(), d = dayRO(k); const type = ui.foodType || dayType(k); const tg = target(type);
  const plan = dayPlanMacros(k, type), c = consumed(k);
  const anyEst = S.foods.some(f => f.est);
  return `<div class="seg" style="margin-top:-4px"><button class="${type === 'train' ? 'on' : ''}" data-a="foodType" data-v="train">Entreno · ${fmt(S.targets.train.kcal)} kcal</button><button class="${type === 'rest' ? 'on' : ''}" data-a="foodType" data-v="rest">Descanso · ${fmt(S.targets.rest.kcal)} kcal</button></div>
  ${type !== dayType(k) ? `<div class="warnbox" style="margin-bottom:12px">Estás viendo el menú de ${type === 'train' ? 'entreno' : 'descanso'}, pero hoy toca ${dayType(k) === 'train' ? 'entreno' : 'descanso'}. <button class="btn sm" data-a="setDayType" data-v="${type}" style="margin-top:6px">Usar este tipo hoy</button></div>` : ''}
  <div class="card"><h2>Menú planificado vs objetivo</h2>${macroRow(plan, tg)}
    <p class="note">${anyEst ? 'Valores calculados con datos orientativos (estimaciones), no con tus etiquetas. ' : ''}Las diferencias son reales: ajusta cantidades o ingredientes para acercarte.</p></div>
  <div class="card"><h2>Consumido hoy</h2>${macroRow(c, target(dayType(k)))}</div>
  ${S.menu.map(m => mealCard(m, k, type, d)).join('')}
  <div class="card"><h2>Extras de hoy <button class="btn sm" data-a="addExtra">${ic('plus')} Añadir</button></h2>
    ${(d.extras || []).length ? `<div class="list">${d.extras.map((x, i) => { const fd = food(x.f); const mm = macros(x.f, x.q); return `<div class="li"><div class="t"><b>${esc(fd ? fd.name : '¿?')}</b><span class="sub">${qtyLabel(fd, x.q)} · ${fmt(mm.kcal)} kcal · ${fmt(mm.p)} g prot.</span></div><button class="ib sm" data-a="delExtra" data-i="${i}" aria-label="Quitar">${ic('trash')}</button></div>`; }).join('')}</div>` : '<div class="sub">Nada fuera del menú. Si comes algo más, añádelo aquí.</div>'}</div>
  <div class="card"><h2>Suplementación opcional</h2><div class="list">
    <div class="li" data-a="habit" data-v="crea" data-k="${k}"><span class="chk ${d.h && d.h.crea ? 'on' : ''}">${d.h && d.h.crea ? ic('check') : ''}</span><div class="t"><b>Creatina monohidrato ${S.settings.creatine} g</b><span class="sub">También los días de descanso</span></div></div>
    <div class="li" data-a="quick" data-v="water"><span class="ib sm">${ic('drop')}</span><div class="t"><b>Agua: ${d.water != null ? fmt(d.water, 1) : '—'} / ${fmt(S.settings.water, 1)} L</b><span class="sub">Ajusta según calor y sudoración</span></div></div></div></div>
  ${S.favs.length ? `<div class="card"><h2>Alternativas favoritas</h2><div class="list">${S.favs.map((f, i) => `<div class="li"><div class="t"><b>${esc(f.name)}</b><span class="sub">${esc((S.menu.find(m => m.id === f.meal) || {}).name || '')} · ${f.items.map(it => esc((food(it.f) || {}).name || '')).join(', ')}</span></div><button class="btn sm" data-a="favApply" data-i="${i}">Usar</button><button class="ib sm" data-a="favDel" data-i="${i}" aria-label="Borrar">${ic('trash')}</button></div>`).join('')}</div></div>` : ''}`;
}
function mealCard(m, k, type, d) {
  const mm = mealMacros(m, k, type); const done = !!(d.meals && d.meals[m.id]); const open = ui.sub['meal-' + m.id];
  return `<div class="card"><div class="meal"><img src="${esc(m.img || '')}" alt="" onerror="this.style.visibility='hidden'"><div style="flex:1" data-a="mealOpen" data-v="${m.id}" role="button" tabindex="0"><div class="sub">${esc(m.t)} · ${esc(m.name)}</div><b>${esc(m.title)}</b><div class="sub">${fmt(mm.kcal)} kcal · P ${fmt(mm.p)} · C ${fmt(mm.c)} · G ${fmt(mm.f)}</div></div>${chk(done, 'mealDone', `data-v="${m.id}" aria-label="Comida hecha"`)}</div>
  ${open ? `<div class="list" style="margin-top:10px">${m.items.map((it, i) => { const fid = itemFood(it, k); const fd = food(fid); const q = itemQty(it, type); const x = macros(fid, q);
    return `<div class="li" data-a="itemEdit" data-m="${m.id}" data-i="${i}"><div class="t"><b>${esc(fd ? fd.name : 'Alimento borrado')}</b><span class="sub">${qtyLabel(fd, q)}${it.qr != null && it.qr !== it.q ? ` · ${type === 'rest' ? 'entreno: ' + qtyLabel(fd, it.q) : 'descanso: ' + qtyLabel(fd, it.qr)}` : ''}${it.rot && it.rot.length > 1 ? ` · rota: ${it.rot.map(r => esc((food(r) || {}).name || r)).join(' / ')}` : ''}</span></div><span class="sub nw">${fmt(x.kcal)} kcal</span>${ic('chev')}</div>`; }).join('')}</div>
    <div class="row wrap" style="gap:8px;margin-top:8px"><button class="btn sm" data-a="itemAdd" data-m="${m.id}">${ic('plus')} Ingrediente</button><button class="btn sm" data-a="mealEdit" data-m="${m.id}">${ic('edit')} Nombre/hora</button><button class="btn sm" data-a="favSave" data-m="${m.id}">${ic('star')} Guardar favorita</button></div>` : ''}</div>`;
}
function equivQty(from, to, q) {
  const a = food(from), b = food(to); if (!a || !b) return q;
  const key = b.cat === 'carb' ? 'c' : b.cat === 'fat' ? 'f' : b.cat === 'prot' ? 'p' : 'kcal';
  const gA = grams(a, q); const target = (a[key] || 0) * gA / 100; if (!b[key]) return b.unit === 'ud' ? q : gA;
  const gB = target / b[key] * 100; return b.unit === 'ud' ? Math.max(1, Math.round(gB / (b.ug || 1))) : Math.round(gB / 5) * 5;
}
function itemSheet(mid, i) {
  const m = S.menu.find(x => x.id === mid); const it = m.items[i]; const k = todayK(); const fid = itemFood(it, k); const fd = food(fid);
  const alts = S.foods.filter(f => f.cat === (fd ? fd.cat : 'prot') && f.id !== fid);
  return `<h2>${esc(fd ? fd.name : 'Ingrediente')}</h2><div class="sub" style="margin-bottom:10px">${esc(m.name)} · ${fd ? `${fmt(fd.kcal)} kcal, ${fmt(fd.p, 1)} g prot./100 g${fd.est ? ' (estimación)' : ''}` : ''}</div>
  <div class="g2"><label class="f"><span>Días de entreno (${fd && fd.unit === 'ud' ? 'unidades' : 'g'})</span><input inputmode="decimal" id="iq" value="${it.q}"></label><label class="f"><span>Días de descanso</span><input inputmode="decimal" id="iqr" value="${it.qr ?? it.q}"></label></div>
  <button class="btn pri full" data-a="itemSave" data-m="${mid}" data-i="${i}">Guardar cantidades</button>
  <h3 style="margin-top:18px">Sustituir por un equivalente</h3><p class="sub" style="margin-top:0">Cantidad ajustada por ${fd && fd.cat === 'carb' ? 'carbohidratos' : fd && fd.cat === 'fat' ? 'grasas' : 'proteína'}; las calorías se recalculan.</p>
  <div class="list">${alts.map(a => { const q2 = equivQty(fid, a.id, it.q); const d1 = macros(fid, it.q), d2 = macros(a.id, q2); const dk = d2.kcal - d1.kcal;
    return `<div class="li" data-a="itemSwap" data-m="${mid}" data-i="${i}" data-f="${a.id}" data-q="${q2}"><div class="t"><b>${esc(a.name)}</b><span class="sub">${qtyLabel(a, q2)} · ${fmt(d2.kcal)} kcal (${dk >= 0 ? '+' : ''}${fmt(dk)}) · P ${fmt(d2.p)} · G ${fmt(d2.f)}</span></div>${ic('swap')}</div>`; }).join('') || '<div class="sub">No hay alternativas en esta categoría.</div>'}</div>
  ${fd && fd.cat === 'prot' ? `<h3 style="margin-top:18px">Rotación diaria</h3><p class="sub" style="margin-top:0">Alterna especies de pescado para limitar la exposición al mercurio. Marca las que quieres rotar (misma cantidad).</p>
    <div class="row wrap" style="gap:6px">${S.foods.filter(f => f.cat === 'prot').map(f => `<button class="btn sm ${(it.rot || [it.f]).includes(f.id) ? 'pri' : ''}" data-a="itemRot" data-m="${mid}" data-i="${i}" data-f="${f.id}">${esc(f.name)}</button>`).join('')}</div>` : ''}
  <button class="btn danger full" style="margin-top:16px" data-a="itemDel" data-m="${mid}" data-i="${i}">${ic('trash')} Quitar ingrediente</button>`;
}
function foodPicker(act, extra = '') {
  return `<input placeholder="Buscar alimento" data-c="pickFilter" style="margin-bottom:8px"><div class="list" id="pickList">${S.foods.map(f => `<div class="li" data-a="${act}" data-f="${f.id}" ${extra} data-name="${esc(f.name.toLowerCase())}"><div class="t"><b>${esc(f.name)}</b><span class="sub">${CATS[f.cat] || ''} · ${fmt(f.kcal)} kcal/100 g</span></div>${ic('plus')}</div>`).join('')}</div>`;
}
function foodDB() {
  const est = S.foods.filter(f => f.est).length;
  return `${est ? `<div class="warnbox" style="margin-bottom:12px">${est} alimentos usan valores orientativos (estimación). Edítalos con los datos de tus etiquetas y desmarca “estimación”.</div>` : ''}
  <button class="btn pri full" data-a="foodNew" style="margin-bottom:12px">${ic('plus')} Nuevo alimento</button>
  ${Object.keys(CATS).map(c => { const fs = S.foods.filter(f => f.cat === c); if (!fs.length) return ''; return `<div class="card"><h2>${CATS[c]}</h2><div class="list">${fs.map(f => `<div class="li" data-a="foodEdit" data-f="${f.id}"><div class="t"><b>${esc(f.name)}${f.brand ? ` <span class="sub">· ${esc(f.brand)}</span>` : ''}</b><span class="sub">${fmt(f.kcal)} kcal · P ${fmt(f.p, 1)} · C ${fmt(f.c, 1)} · G ${fmt(f.f, 1)} /100 g ${f.kind}${f.price != null ? ` · ${fmt(f.price, 2)} €` : ''}</span></div>${f.est ? '<span class="pill warn">estim.</span>' : '<span class="pill ok">etiqueta</span>'}</div>`).join('')}</div></div>`; }).join('')}`;
}
function foodForm(f) {
  const v = (k, d = '') => esc(f && f[k] != null ? f[k] : d);
  const inp = (k, l, mode = 'decimal') => `<label class="f"><span>${l}</span><input name="${k}" inputmode="${mode}" value="${v(k)}"></label>`;
  return `<h2>${f ? 'Editar alimento' : 'Nuevo alimento'}</h2><form data-form="foodSave" data-f="${f ? f.id : ''}">
  <label class="f"><span>Nombre</span><input name="name" required value="${v('name')}"></label>
  <div class="g2"><label class="f"><span>Marca</span><input name="brand" value="${v('brand')}"></label><label class="f"><span>Categoría</span><select name="cat">${Object.entries(CATS).map(([k, l]) => `<option value="${k}" ${f && f.cat === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
  <div class="g2"><label class="f"><span>Se cuenta en</span><select name="unit"><option value="g" ${!f || f.unit === 'g' ? 'selected' : ''}>gramos</option><option value="ud" ${f && f.unit === 'ud' ? 'selected' : ''}>unidades</option></select></label>${inp('ug', 'Gramos por unidad')}</div>
  <div class="g2">${inp('pack', 'Envase (g o ud)')}${inp('price', 'Precio envase (€)')}</div>
  <label class="f"><span>Descripción del envase (opcional)</span><input name="packName" value="${v('packName')}" placeholder="p. ej. lata 120 g, 85 g escurrido"></label>
  <div class="sub" style="margin:6px 0">Por 100 g</div>
  <div class="g3">${inp('kcal', 'kcal')}${inp('p', 'Proteínas')}${inp('c', 'Carbohidratos')}${inp('f', 'Grasas')}${inp('fib', 'Fibra')}<label class="f"><span>Peso</span><select name="kind">${['crudo','seco','cocinado','escurrido'].map(k => `<option ${f && f.kind === k ? 'selected' : ''}>${k}</option>`).join('')}</select></label></div>
  <label class="row" style="margin:8px 0 14px"><input type="checkbox" name="est" ${!f || f.est ? 'checked' : ''} style="width:22px;min-height:22px"> <span>Valores orientativos (estimación)</span></label>
  <div class="g2">${f ? `<button type="button" class="btn danger" data-a="foodDel" data-f="${f.id}">${ic('trash')} Borrar</button>` : '<span></span>'}<button class="btn pri">Guardar</button></div></form>`;
}
function foodPrep() {
  const need = shopNeeds(4); // de domingo a miércoles aprox
  const cook = ['patata', 'arroz', 'verdura'].map(id => { const fd = food(id); return fd ? `<li>${esc(fd.name)}: ${qtyLabel(fd, Math.round(need[id] || 0))} ${fd.kind === 'seco' ? 'en seco' : ''}</li>` : ''; }).join('');
  return `<div class="card"><h2>Cocinar dos veces por semana</h2><p class="sub">Domingo y miércoles. Prepara patatas, verduras y arroz para varios días; añade huevos, conservas, aguacate o cottage al momento de comer.</p>
    <h3>Cantidades aproximadas por tanda (≈ 3-4 días)</h3><ul class="sub" style="padding-left:18px">${cook}</ul></div>
  <div class="card"><h2>Conservación</h2><ul class="sub" style="padding-left:18px;line-height:1.7"><li>Enfría rápido lo cocinado (bandejas poco profundas) y refrigera antes de 1-2 horas.</li><li>Congela las raciones que no vayas a comer pronto.</li><li><b>Arroz cocido refrigerado: consúmelo en 24 h o congélalo.</b></li><li>Recalienta hasta que esté bien caliente por dentro.</li></ul></div>`;
}

/* ========== COMPRA E INVENTARIO ========== */
function shopNeeds(nDays, nTrain, nRest) {
  let types;
  if (nDays != null && nTrain == null) { types = [...Array(nDays)].map((_, i) => dayType(key(addDays(new Date(), i)))); }
  else types = [...Array(nTrain).fill('train'), ...Array(nRest).fill('rest')];
  const need = {}; const base = dayNum(todayK());
  types.forEach((type, i) => { const k = key(addDays(new Date(), i));
    for (const m of S.menu) for (const it of m.items) { const fid = it.rot && it.rot.length > 1 ? it.rot[(base + i) % it.rot.length] : it.f; need[fid] = (need[fid] || 0) + itemQty(it, type); } });
  if (food('creatina')) need.creatina = (need.creatina || 0) + S.settings.creatine * types.length;
  return need;
}
function shopRows() {
  const sh = S.shop; const need = shopNeeds(null, sh.trainDays, sh.restDays);
  return S.foods.filter(f => need[f.id] || f.id in sh.bought).map(f => {
    const n = need[f.id] || 0; const isB = f.id in sh.bought; const bought = sh.bought[f.id] || 0; const inv = S.inv[f.id] || 0; const have = Math.max(0, inv - bought);
    const pending = Math.max(0, n - have); const pack = num(f.pack) || 0; const packs = pack ? Math.ceil(pending / pack - 1e-9) : null; const buy = pack ? packs * pack : pending;
    return {f, n, have, pending, pack, packs, buy, left:buy - pending, cost:f.price != null && packs != null ? packs * f.price : null, bought:isB};
  });
}
function vShop() {
  const seg = ui.sub.shop || 'lista';
  return hdr('Compra', 'Lo que necesitas consumir y lo que de verdad tienes que comprar') +
    `<div class="seg">${[['lista','Lista semanal'],['despensa','Despensa']].map(([v, l]) => `<button class="${seg === v ? 'on' : ''}" data-a="sub" data-s="shop" data-v="${v}">${l}</button>`).join('')}</div>` + (seg === 'lista' ? shopList() : pantry());
}
function shopList() {
  const sh = S.shop, rows = shopRows(); const total = rows.reduce((a, r) => a + (r.cost || 0), 0); const priced = rows.filter(r => r.cost != null).length;
  const cats = [['prot','Proteínas'],['carb','Carbohidratos'],['veg','Verduras y grasas'],['sup','Suplementos'],['otro','Otros']];
  const catOf = f => f.cat === 'fat' ? 'veg' : f.cat;
  const doneN = rows.filter(r => r.bought || r.packs === 0).length;
  return `<div class="card"><h2>Periodo a cubrir</h2><div class="g2">
    <label class="f"><span>Días de entreno</span><input inputmode="numeric" data-c="shopN" data-f="trainDays" value="${sh.trainDays}"></label>
    <label class="f"><span>Días de descanso</span><input inputmode="numeric" data-c="shopN" data-f="restDays" value="${sh.restDays}"></label></div>
    <div class="row sp"><span class="sub">${sh.trainDays + sh.restDays} días · ${doneN}/${rows.length} resueltos</span><span class="num" style="font-weight:700">${priced ? fmt(total, 2) + ' €' : 'Sin precios'}</span></div>
    ${priced && priced < rows.length ? `<p class="note">Coste estimado con ${priced} de ${rows.length} productos con precio. Añade precios en Alimentos.</p>` : !priced ? '<p class="note">Añade el precio de cada envase en Comida › Alimentos para ver el coste estimado.</p>' : ''}</div>
  ${cats.map(([c, l]) => { const rs = rows.filter(r => catOf(r.f) === c); if (!rs.length) return ''; return `<div class="card"><h2>${l}</h2><div class="list">${rs.map(r => `<div class="li" style="align-items:flex-start;${r.bought ? 'opacity:.55' : ''}">${chk(r.bought, 'shopBuy', `data-f="${r.f.id}" aria-label="Comprado"`)}<div class="t" data-a="shopRow" data-f="${r.f.id}"><b>${esc(r.f.name)}</b>
    <span class="sub">Consumo ${qtyLabel(r.f, Math.round(r.n * 10) / 10)} · en casa ${qtyLabel(r.f, Math.round(r.have * 10) / 10)}</span>
    <span class="sub">${r.pending <= 0 ? '<span class="pill ok">Cubierto con la despensa</span>' : r.pack ? `Comprar <b style="color:var(--ink)">${r.packs} × ${esc(r.f.packName || qtyLabel(r.f, r.pack))}</b> = ${qtyLabel(r.f, r.buy)}${r.left > 0 ? ` · sobran ${qtyLabel(r.f, Math.round(r.left))}` : ''}` : `Comprar ${qtyLabel(r.f, r.pending)}`}${r.cost != null && r.packs ? ` · ${fmt(r.cost, 2)} €` : ''}</span></div></div>`).join('')}</div></div>`; }).join('')}
  <div class="card"><h2>Productos añadidos a mano</h2>${sh.manual.length ? `<div class="list">${sh.manual.map((x, i) => `<div class="li">${chk(x.done, 'manToggle', `data-i="${i}"`)}<div class="t"><b>${esc(x.name)}</b>${x.qty ? `<span class="sub">${esc(x.qty)}</span>` : ''}</div><button class="ib sm" data-a="manDel" data-i="${i}" aria-label="Borrar">${ic('trash')}</button></div>`).join('')}</div>` : ''}
    <form class="row" data-form="manAdd" style="margin-top:8px"><input name="name" placeholder="Producto" required><input name="qty" placeholder="Cantidad" style="max-width:110px"><button class="btn pri" aria-label="Añadir">${ic('plus')}</button></form></div>
  <div class="g2"><button class="btn" data-a="shopCopy">${ic('copy')} Copiar lista</button><button class="btn" data-a="shopReset">Reiniciar semana</button></div>
  <p class="note">Al marcar un producto como comprado se suma a la despensa. “Reiniciar semana” quita las marcas sin tocar la despensa.</p>`;
}
function shopText() {
  const rows = shopRows().filter(r => r.pending > 0 && !r.bought);
  const lines = [`🛒 Compra (${S.shop.trainDays} días entreno + ${S.shop.restDays} descanso)`];
  for (const c of ['prot','carb','veg','fat','sup','otro']) { const rs = rows.filter(r => r.f.cat === c); if (!rs.length) continue; lines.push('', CATS[c].toUpperCase());
    rs.forEach(r => lines.push(`- ${r.f.name}: ${r.pack ? `${r.packs} × ${r.f.packName || qtyLabel(r.f, r.pack)}` : qtyLabel(r.f, r.pending)}`)); }
  const man = S.shop.manual.filter(x => !x.done); if (man.length) { lines.push('', 'OTROS'); man.forEach(x => lines.push(`- ${x.name}${x.qty ? ': ' + x.qty : ''}`)); }
  return lines.join('\n');
}
function pantry() {
  const daily = shopNeeds(null, 5, 2); const low = [];
  const rows = S.foods.map(f => { const inv = S.inv[f.id] || 0; const perDay = (daily[f.id] || 0) / 7; const daysLeft = perDay ? inv / perDay : null; if (perDay && daysLeft < 2) low.push(f); return {f, inv, perDay, daysLeft}; });
  return `${low.length ? `<div class="warnbox" style="margin-bottom:12px"><b>Se acaban pronto (menos de 2 días):</b> ${low.map(f => esc(f.name)).join(', ')}</div>` : ''}
  <div class="card"><h2>Existencias</h2><div class="list">${rows.filter(r => r.perDay || r.inv).map(r => `<div class="li"><div class="t"><b>${esc(r.f.name)}</b><span class="sub">${r.daysLeft != null ? `≈ ${fmt(r.daysLeft, 1)} días` : 'no está en el menú'}</span></div><input inputmode="decimal" data-c="inv" data-f="${r.f.id}" value="${r.inv ? Math.round(r.inv * 10) / 10 : ''}" placeholder="0" style="width:90px;text-align:right"><span class="sub" style="width:20px">${r.f.unit === 'ud' ? 'ud' : 'g'}</span></div>`).join('')}</div>
  <p class="note">Al marcar una comida como hecha se descuentan sus ingredientes (una sola vez; si la desmarcas se devuelven).</p></div>
  <div class="card"><h2>Añadir a la despensa</h2>${foodPicker('invPick')}</div>`;
}
/* ========== PROGRESO ========== */
const isLb = () => S.settings.units === 'lb';
const wOut = kg => kg == null ? null : isLb() ? kg * 2.20462 : kg;
const wIn = v => v == null ? null : isLb() ? v / 2.20462 : v;
const cOut = cm => cm == null ? null : isLb() ? cm / 2.54 : cm;
const cIn = v => v == null ? null : isLb() ? v * 2.54 : v;
const WU = () => isLb() ? 'lb' : 'kg', CU = () => isLb() ? 'in' : 'cm';
function vProg() {
  const seg = ui.sub.prog || 'reg';
  const body = seg === 'reg' ? progReg() : seg === 'graf' ? progCharts() : seg === 'rev' ? progReview() : progPhotos();
  const isSun = dow(new Date()) === 6; const wid = key(mondayOf(new Date()));
  return hdr('Progreso', 'Peso, cintura, fuerza y hábitos: todo cuenta') +
    (isSun && !S.reviews.some(r => r.week === wid) && seg !== 'rev' ? `<div class="accbox" style="margin-bottom:12px" data-a="sub" data-s="prog" data-v="rev" role="button">Es domingo: toca para hacer tu revisión semanal.</div>` : '') +
    `<div class="seg">${[['reg','Registrar'],['graf','Gráficos'],['rev','Revisión'],['fotos','Fotos']].map(([v, l]) => `<button class="${seg === v ? 'on' : ''}" data-a="sub" data-s="prog" data-v="${v}">${l}</button>`).join('')}</div>` + body;
}
function progReg() {
  const k = todayK(), d = dayRO(k); const ms = [...S.measures].sort((a, b) => a.date < b.date ? 1 : -1); const cur = S.measures.find(m => m.date === k) || {};
  const o = (v, f) => v == null ? '' : r1(f(v));
  return `<div class="card"><h2>Medidas de hoy</h2><form data-form="measure">
    <label class="f"><span>Fecha</span><input type="date" name="date" value="${k}" max="${k}"></label>
    <div class="g2"><label class="f"><span>Peso (${WU()})</span><input name="weight" inputmode="decimal" value="${o(cur.weight, wOut)}" placeholder="En ayunas"></label><label class="f"><span>Cintura (${CU()})</span><input name="waist" inputmode="decimal" value="${o(cur.waist, cOut)}" placeholder="A la altura del ombligo"></label>
    <label class="f"><span>Pecho (${CU()})</span><input name="chest" inputmode="decimal" value="${o(cur.chest, cOut)}"></label><label class="f"><span>Brazo (${CU()})</span><input name="arm" inputmode="decimal" value="${o(cur.arm, cOut)}"></label>
    <label class="f"><span>Pierna (${CU()})</span><input name="leg" inputmode="decimal" value="${o(cur.leg, cOut)}"></label></div>
    <button class="btn pri full">Guardar medidas</button></form><p class="note">Pésate en ayunas, tras ir al baño. Lo útil es la media semanal, no un día suelto.</p></div>
  <div class="card"><h2>Sensaciones de hoy</h2><div class="sub" style="margin-bottom:8px">Nivel de energía</div><div class="g4" style="grid-template-columns:repeat(5,minmax(0,1fr))">${[1,2,3,4,5].map(n => `<button class="btn ${d.energy === n ? 'pri' : ''}" data-a="energy" data-v="${n}">${n}</button>`).join('')}</div>
    <label class="f" style="margin-top:10px"><span>Cómo me siento</span><textarea data-c="dayf" data-f="feel" data-k="${k}" placeholder="Recuperación, ánimo, hambre…">${esc(d.feel || '')}</textarea></label></div>
  <div class="card"><h2>Historial de medidas</h2>${ms.length ? `<table class="t"><thead><tr><th>Fecha</th><th class="r">Peso</th><th class="r">Cint.</th><th class="r">Pecho</th><th class="r">Brazo</th><th></th></tr></thead><tbody>${ms.slice(0, 30).map(m => `<tr><td class="nw">${parseKey(m.date).getDate()}/${parseKey(m.date).getMonth() + 1}</td><td class="r">${fmt(wOut(m.weight), 1)}</td><td class="r">${fmt(cOut(m.waist), 1)}</td><td class="r">${fmt(cOut(m.chest), 1)}</td><td class="r">${fmt(cOut(m.arm), 1)}</td><td class="r"><button class="ib sm" data-a="measDel" data-v="${m.date}" aria-label="Borrar">${ic('trash')}</button></td></tr>`).join('')}</tbody></table>` : '<div class="empty">Aún no hay medidas. La primera será tu punto de partida.</div>'}</div>`;
}
function weeklyAvg(getter, weeks = 12) {
  const out = []; const m0 = mondayOf(new Date());
  for (let i = weeks - 1; i >= 0; i--) { const m = addDays(m0, -7 * i); const ks = [...Array(7)].map((_, j) => key(addDays(m, j))); const vals = ks.map(getter).filter(v => v != null);
    out.push({label:`${m.getDate()}/${m.getMonth() + 1}`, v:vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null, n:vals.length, ks}); }
  return out;
}
function progCharts() {
  const ms = [...S.measures].sort((a, b) => a.date > b.date ? 1 : -1);
  const wts = ms.filter(m => m.weight != null), wai = ms.filter(m => m.waist != null);
  const byDate = Object.fromEntries(ms.map(m => [m.date, m]));
  const wAvg = weeklyAvg(k => byDate[k] && byDate[k].weight != null ? byDate[k].weight : null);
  const last30 = [...Array(30)].map((_, i) => key(addDays(new Date(), i - 29))); const lbl30 = last30.map(k => parseKey(k).getDate() + '');
  const tw = weeklyAvg(() => null, 8).map(w => ({label:w.label, v:w.ks.filter(k => sessionOn(k).length).length}));
  const protW = weeklyAvg(k => { const d = dayRO(k); return d.meals && Object.values(d.meals).some(Boolean) || (d.extras || []).length ? consumed(k).p : null; }, 8);
  const empty = t => `<div class="empty">${t}</div>`;
  const names = allExNames(); const sel = ui.progEx && names.includes(ui.progEx) ? ui.progEx : names[0]; const h = sel ? exHistory(sel) : [];
  return `<div class="card"><h2>Peso corporal</h2>${wts.length ? chart('line', {labels:wts.map(m => parseKey(m.date).getDate() + '/' + (parseKey(m.date).getMonth() + 1)), series:[{vals:wts.map(m => r1(wOut(m.weight)))}], unit:WU(), dots:1}) : empty('Registra tu peso para ver la evolución.')}</div>
  <div class="card"><h2>Promedio semanal del peso</h2>${wAvg.some(w => w.v != null) ? chart('bars', {labels:wAvg.map(w => w.label), vals:wAvg.map(w => w.v == null ? null : r1(wOut(w.v))), unit:WU(), zoom:1}) : empty('Aparecerá con tus pesajes semanales.')}</div>
  <div class="card"><h2>Cintura</h2>${wai.length ? chart('line', {labels:wai.map(m => parseKey(m.date).getDate() + '/' + (parseKey(m.date).getMonth() + 1)), series:[{vals:wai.map(m => r1(cOut(m.waist)))}], unit:CU(), dots:1}) : empty('Mide tu cintura una vez por semana.')}</div>
  <div class="card"><h2>Fuerza por ejercicio</h2>${names.length ? `<select data-c="progEx">${names.map(n => `<option ${n === sel ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select><div style="margin-top:8px">${chart('line', {labels:h.map(x => parseKey(x.date).getDate() + '/' + (parseKey(x.date).getMonth() + 1)), series:[{vals:h.map(x => r1(x.best))}], unit:'kg', dots:1})}</div><p class="note">1RM estimado (fórmula de Epley) a partir de tu mejor serie.</p>` : empty('Registra entrenamientos para ver tu fuerza.')}</div>
  <div class="card"><h2>Entrenamientos por semana</h2>${S.sessions.some(s => s.endedAt) ? chart('bars', {labels:tw.map(w => w.label), vals:tw.map(w => w.v), limit:5, goodAbove:1, unit:''}) : empty('Sin entrenamientos registrados.')}</div>
  <div class="card"><h2>Horas de sueño · 30 días</h2>${last30.some(k => dayRO(k).sleep != null) ? chart('line', {labels:lbl30, series:[{vals:last30.map(k => dayRO(k).sleep ?? null)}], unit:'h', limitConst:S.targets.sleepGoal, dots:1}) : empty('Registra tus horas de sueño en Objetivos.')}</div>
  <div class="card"><h2>Tiempo de reels · 30 días</h2>${last30.some(k => dayRO(k).screen != null) ? chart('line', {labels:lbl30, series:[{vals:last30.map(k => dayRO(k).screen ?? null)}], limitLine:last30.map(k => reelsLimit(k).min), unit:'min', dots:1}) : empty('Registra tus minutos de reels.')}</div>
  <div class="card"><h2>Cumplimiento de hábitos · 30 días</h2>${last30.some(k => k >= S.profile.start && hasAnyData(k)) ? chart('bars', {labels:lbl30, vals:last30.map(k => k >= S.profile.start && hasAnyData(k) ? Math.round(habitState(k).pct * 100) : null), limit:60, goodAbove:1, unit:'%'}) : empty('Marca tus hábitos para ver el cumplimiento.')}</div>
  <div class="card"><h2>Proteína media por semana</h2>${protW.some(w => w.v != null) ? chart('bars', {labels:protW.map(w => w.label), vals:protW.map(w => w.v == null ? null : Math.round(w.v)), limit:S.targets.train.p, goodAbove:1, unit:'g'}) : empty('Marca tus comidas para calcularla.')}<p class="note">Solo cuenta los días en los que marcaste comidas.</p></div>
  <div class="card"><h2>Pasos diarios · 30 días</h2>${last30.some(k => dayRO(k).steps != null) ? chart('bars', {labels:lbl30, vals:last30.map(k => dayRO(k).steps ?? null), limit:S.targets.steps, goodAbove:1, unit:''}) : empty('Registra tus pasos.')}</div>`;
}
function weekStats(ks) {
  const sess = S.sessions.filter(s => s.endedAt && ks.includes(s.date)); const sl = ks.map(k => dayRO(k).sleep).filter(v => v != null); const sc = ks.map(k => dayRO(k).screen).filter(v => v != null);
  const meals = ks.map(k => S.menu.filter(m => dayRO(k).meals && dayRO(k).meals[m.id]).length).reduce((a, b) => a + b, 0);
  const wa = S.measures.filter(m => ks.includes(m.date) && m.waist != null).sort((a, b) => a.date > b.date ? 1 : -1);
  return {trains:sess.length, cardio:ks.filter(cardioOn).length, sleep:sl.length ? sl.reduce((a, b) => a + b, 0) / sl.length : null, screen:sc.length ? sc.reduce((a, b) => a + b, 0) / sc.length : null, meals, mealsTot:S.menu.length * 7, waist:wa.length ? wa[wa.length - 1].waist : null};
}
function progReview() {
  const wid = key(mondayOf(new Date())); const ks = weekKeys(); const st = weekStats(ks); const prev = S.reviews.find(r => r.week === wid) || {a:{}};
  const pst = weekStats(weekKeys(addDays(new Date(), -7)));
  const Q = [['fuerza','¿He mejorado en fuerza?'],['dormir','¿Cómo he dormido?'],['cintura','¿Cómo ha evolucionado mi cintura?'],['comida','¿He cumplido la alimentación?'],['reels','¿Cuánto tiempo he dedicado a los reels?'],['siento','¿Cómo me siento?'],['mejorar','¿Qué puedo mejorar la próxima semana?']];
  const auto = {fuerza:'', dormir:st.sleep != null ? `Media ${fmt(st.sleep, 1)} h` : 'Sin registros', cintura:st.waist != null ? `${fmt(cOut(st.waist), 1)} ${CU()}${pst.waist != null ? ` (antes ${fmt(cOut(pst.waist), 1)})` : ''}` : 'Sin medida esta semana', comida:`${st.meals} de ${st.mealsTot} comidas marcadas`, reels:st.screen != null ? `Media ${fmtMin(Math.round(st.screen))}/día` : 'Sin registros', siento:'', mejorar:''};
  return `<div class="card"><h2>Revisión semanal <span class="pill">${parseKey(ks[0]).getDate()}-${parseKey(ks[6]).getDate()} ${MONTHS[parseKey(ks[6]).getMonth()]}</span></h2>
    <div class="g3" style="margin-bottom:12px"><div class="tile"><div class="num">${st.trains}</div><div class="lbl">entrenos</div></div><div class="tile"><div class="num">${st.cardio}</div><div class="lbl">cardio</div></div><div class="tile"><div class="num">${st.sleep != null ? fmt(st.sleep, 1) : '—'}</div><div class="lbl">h sueño</div></div></div>
    <form data-form="review">${Q.map(([k, q]) => `<label class="f"><span>${q}${auto[k] ? ` · <b>${esc(auto[k])}</b>` : ''}</span><textarea name="${k}" style="min-height:56px">${esc(prev.a[k] || '')}</textarea></label>`).join('')}
    <button class="btn pri full">${S.reviews.some(r => r.week === wid) ? 'Actualizar revisión' : 'Guardar revisión'}</button></form></div>
  ${nutritionReview()}
  ${S.reviews.length ? `<div class="card"><h2>Revisiones anteriores</h2><div class="list">${S.reviews.slice().reverse().map(r => `<div class="li" data-a="revView" data-v="${r.week}"><div class="t"><b>Semana del ${parseKey(r.week).getDate()}/${parseKey(r.week).getMonth() + 1}</b><span class="sub">${esc((r.a.mejorar || r.a.siento || '').slice(0, 80))}</span></div>${ic('chev')}</div>`).join('')}</div></div>` : ''}`;
}
function nutritionReview() {
  const days = daysBetween(S.profile.start, todayK());
  const byDate = Object.fromEntries(S.measures.map(m => [m.date, m]));
  const w = weeklyAvg(k => byDate[k] && byDate[k].weight != null ? byDate[k].weight : null, 6).filter(x => x.v != null && x.n >= 3);
  let msg, sug = null;
  if (days < 21) msg = `La primera revisión de calorías llega a los 21 días (faltan ${21 - days}). Hasta entonces, constancia.`;
  else if (w.length < 2) msg = 'Necesito al menos dos semanas con 3 o más pesajes para valorar la tendencia.';
  else {
    const a = w[w.length - 2], b = w[w.length - 1]; const rate = b.v - a.v; const pct = rate / a.v * 100;
    const wa = S.measures.filter(m => m.waist != null).sort((x, y) => x.date > y.date ? 1 : -1); const waistDelta = wa.length >= 2 ? wa[wa.length - 1].waist - wa[Math.max(0, wa.length - 4)].waist : null;
    msg = `Media semanal: ${fmt(wOut(a.v), 1)} → ${fmt(wOut(b.v), 1)} ${WU()} (${rate >= 0 ? '+' : ''}${fmt(wOut(rate) * 1000 / (isLb() ? 2.20462 : 1), 0)} g/semana)${waistDelta != null ? `, cintura ${waistDelta >= 0 ? '+' : ''}${fmt(cOut(waistDelta), 1)} ${CU()}` : ''}.`;
    const id = 'n-' + key(mondayOf(new Date()));
    if (!S.suggestions.some(s => s.id === id)) {
      if (pct < -0.5) sug = {id, d:100, t:'Pierdes peso más rápido de lo buscado (100-250 g/semana). Sugerencia: +100 kcal (+25 g de carbohidratos) en ambos tipos de día.'};
      else if (rate > 0.1 && (waistDelta == null || waistDelta >= 0)) sug = {id, d:-100, t:'El peso sube y la cintura no baja. Sugerencia: −100 kcal (−25 g de carbohidratos) en ambos tipos de día.'};
      else if (rate > -0.1 && waistDelta != null && waistDelta < 0) msg += ' Peso estable con cintura bajando: eso también es progreso. Mantén las calorías.';
      else if (rate > -0.1 && rate <= 0.1 && waistDelta != null && waistDelta >= 0) sug = {id, d:-100, t:'Peso y cintura estables. Si tu fuerza no sube, prueba −100 kcal (−25 g de carbohidratos).'};
      else msg += ' Ritmo dentro de lo previsto: mantén las calorías.';
    }
  }
  const hist = S.suggestions.slice(-4).reverse();
  return `<div class="card"><h2>Revisión nutricional</h2><p class="sub">${esc(msg)}</p>
    ${sug ? `<div class="accbox"><p style="margin:0 0 10px">${esc(sug.t)}</p><p class="sub" style="margin:0 0 10px">Si notas peor rendimiento o recuperación, revisa el déficit aunque la báscula diga otra cosa.</p><div class="g2"><button class="btn" data-a="sugNo" data-v="${sug.id}" data-d="${sug.d}">Rechazar</button><button class="btn pri" data-a="sugYes" data-v="${sug.id}" data-d="${sug.d}">Aceptar</button></div></div>` : ''}
    ${hist.length ? `<div class="sub" style="margin-top:10px">${hist.map(s => `${s.ok ? 'Aceptado' : 'Rechazado'}: ${s.d > 0 ? '+' : ''}${s.d} kcal (${parseKey(s.date).getDate()}/${parseKey(s.date).getMonth() + 1})`).join('<br>')}</div>` : ''}
    <p class="note">Nunca se cambian las calorías solas por una fluctuación: cada ajuste es una sugerencia que tú aceptas o rechazas.</p></div>`;
}
/* fotos: solo en este dispositivo (IndexedDB), nunca se suben */
const PH = {db:null, list:[]};
function phDB() { return new Promise((res, rej) => { if (PH.db) return res(PH.db); try { const r = indexedDB.open('recomp-fotos', 1); r.onupgradeneeded = () => r.result.createObjectStore('p', {keyPath:'id'}); r.onsuccess = () => { PH.db = r.result; res(PH.db); }; r.onerror = () => rej(r.error); } catch (e) { rej(e); } }); }
async function phLoad() { try { const db = await phDB(); return await new Promise(res => { const q = db.transaction('p').objectStore('p').getAll(); q.onsuccess = () => res(q.result || []); q.onerror = () => res([]); }); } catch (e) { return null; } }
async function phPut(o) { const db = await phDB(); return new Promise((res, rej) => { const t = db.transaction('p', 'readwrite'); t.objectStore('p').put(o); t.oncomplete = res; t.onerror = () => rej(t.error); }); }
async function phDel(id) { const db = await phDB(); return new Promise(res => { const t = db.transaction('p', 'readwrite'); t.objectStore('p').delete(id); t.oncomplete = res; }); }
function progPhotos() {
  setTimeout(async () => { const l = await phLoad(); const el = document.getElementById('phGrid'); if (!el) return;
    if (l === null) { el.innerHTML = '<div class="empty" style="grid-column:1/-1">Este navegador no permite guardar fotos aquí.</div>'; return; }
    PH.list = l.sort((a, b) => a.date < b.date ? 1 : -1);
    el.innerHTML = PH.list.length ? PH.list.map(p => `<div data-a="phView" data-v="${p.id}" style="cursor:pointer"><img src="${p.src}" alt="Foto ${esc(p.date)}"><div class="sub" style="font-size:12px">${parseKey(p.date).getDate()}/${parseKey(p.date).getMonth() + 1}</div></div>`).join('') : '<div class="empty" style="grid-column:1/-1">Sin fotos. Son opcionales.</div>'; }, 0);
  return `<div class="card"><h2>Fotos de progreso</h2><p class="sub">Se guardan solo en este dispositivo y navegador: no se suben a la nube ni se usan para estimar tu grasa corporal. No se incluyen en la exportación.</p>
    <label class="btn pri full" style="margin:8px 0 12px">${ic('cam')} Añadir foto<input type="file" accept="image/*" data-c="phAdd" style="display:none"></label><div class="photos" id="phGrid"><div class="empty" style="grid-column:1/-1">Cargando…</div></div></div>`;
}

/* ========== AJUSTES ========== */
function vSettings() {
  const P = S.profile, T = S.targets;
  const inp = (c, f, v, l, mode = 'decimal', extra = '') => `<label class="f"><span>${l}</span><input data-c="${c}" data-f="${f}" ${extra} inputmode="${mode}" value="${esc(v ?? '')}"></label>`;
  const wkOpts = cur => `<option value="">Descanso</option>` + Object.entries(S.workouts).map(([id, w]) => `<option value="${id}" ${cur === id ? 'selected' : ''}>${esc(w.name)}</option>`).join('');
  return `<div class="hdr"><div class="row"><button class="ib" data-a="tab" data-v="home" aria-label="Volver">${ic('back')}</button><h1>Ajustes</h1></div></div>
  <div class="card"><h2>Datos personales</h2><div class="g2">${inp('prof', 'name', P.name, 'Nombre', 'text')}${inp('prof', 'age', P.age, 'Edad', 'numeric')}${inp('prof', 'height', P.height, 'Altura (cm)')}${inp('prof', 'startWeight', P.startWeight, 'Peso inicial (kg)')}
    <label class="f"><span>Inicio del proyecto</span><input type="date" data-c="prof" data-f="start" value="${esc(P.start)}"></label>${inp('prof', 'months', P.months, 'Duración (meses)', 'numeric')}</div>
    <p class="note">IMC inicial aproximado: ${fmt(P.startWeight / ((P.height / 100) ** 2), 1)}. Grasa corporal: desconocida (no se estima).</p></div>
  <div class="card"><h2>Objetivos nutricionales</h2><div class="sub">Días de entreno</div><div class="g4">${['kcal','p','c','f'].map(f => inp('tgt', f, T.train[f], {kcal:'kcal',p:'Prot. g',c:'Carb. g',f:'Grasa g'}[f], 'numeric', 'data-t="train"')).join('')}</div>
    <div class="sub">Días de descanso</div><div class="g4">${['kcal','p','c','f'].map(f => inp('tgt', f, T.rest[f], {kcal:'kcal',p:'Prot. g',c:'Carb. g',f:'Grasa g'}[f], 'numeric', 'data-t="rest"')).join('')}</div>
    <p class="note">Media semanal (con tu plan actual): ${fmt((T.train.kcal * S.plan.filter(p => p.w).length + T.rest.kcal * S.plan.filter(p => !p.w).length) / 7)} kcal/día. Valores provisionales: tu mantenimiento real aún no está confirmado.</p></div>
  <div class="card"><h2>Semana de entrenamiento</h2>${S.plan.map((p, i) => `<div class="row" style="margin-bottom:8px"><b style="width:76px;flex:none">${DAYS[i]}</b><select data-c="planf" data-i="${i}" data-f="w">${wkOpts(p.w)}</select><input data-c="planf" data-i="${i}" data-f="cardio" inputmode="numeric" value="${p.cardio || ''}" placeholder="cardio" style="width:84px;flex:none" aria-label="Minutos de cardio"></div>`).join('')}
    <div class="row wrap" style="gap:8px;margin-top:6px">${Object.entries(S.workouts).map(([id, w]) => `<button class="btn sm" data-a="editW" data-v="${id}">${ic('edit')} ${esc(w.name)}</button>`).join('')}<button class="btn sm" data-a="newW">${ic('plus')} Rutina</button></div>
    <div class="g3" style="margin-top:10px">${inp('set', 'restComp', S.settings.restComp, 'Desc. compuesto (s)', 'numeric')}${inp('set', 'restIso', S.settings.restIso, 'Desc. aislamiento (s)', 'numeric')}<label class="f"><span>Temporizador auto</span><select data-c="set" data-f="autoRest"><option value="1" ${S.settings.autoRest ? 'selected' : ''}>Sí</option><option value="0" ${S.settings.autoRest ? '' : 'selected'}>No</option></select></label></div></div>
  <div class="card"><h2>Horarios y hábitos</h2><button class="btn full" data-a="editSchedule" style="margin-bottom:10px">${ic('clock')} Editar horario diario</button>
    <div class="g2">${inp('tg', 'steps', T.steps, 'Pasos diarios', 'numeric')}${inp('tg', 'stepsMax', T.stepsMax, 'Pasos (meta posterior)', 'numeric')}${inp('tg', 'sleepMin', T.sleepMin, 'Sueño mínimo (h)')}${inp('tg', 'sleepMax', T.sleepMax, 'Sueño máximo (h)')}${inp('tg', 'sleepGoal', T.sleepGoal, 'Objetivo sueño (h)')}<label class="f"><span>Hora de despertar</span><input type="time" data-c="tg" data-f="wake" value="${esc(T.wake)}"></label>${inp('set', 'water', S.settings.water, 'Agua (L)')}${inp('set', 'creatine', S.settings.creatine, 'Creatina (g/día)')}</div>
    <div class="g2"><button class="btn" data-a="editReels">Límites de reels</button><button class="btn" data-a="editBed">Etapas de sueño</button></div></div>
  <div class="card"><h2>Alimentos, menú y precios</h2><button class="btn full" data-a="goFoodDB">Abrir base de alimentos</button></div>
  <div class="card"><h2>Unidades y tema</h2><label class="f"><span>Peso corporal y medidas</span><select data-c="set" data-f="units"><option value="kg" ${!isLb() ? 'selected' : ''}>kg y cm</option><option value="lb" ${isLb() ? 'selected' : ''}>lb y pulgadas</option></select></label><p class="note" style="margin-top:-4px">Las cargas del gimnasio se registran siempre en kg.</p>
    <div class="sub" style="margin:8px 0 6px">Color principal</div><div class="row" style="gap:10px">${Object.entries(THEMES).map(([k, t]) => `<button data-a="theme" data-v="${k}" aria-label="Color ${k}" style="width:44px;height:44px;border-radius:14px;border:${S.settings.theme === k ? '3px solid #fff' : '1px solid var(--line)'};background:${t[0]};cursor:pointer"></button>`).join('')}</div></div>
  <div class="card"><h2>Tus datos</h2><div class="row" style="margin-bottom:10px">${ic('cloud')}<span class="sub" id="cloudSt">${cloudLabel()}</span></div>
    <div class="g2"><button class="btn" data-a="export">Exportar JSON</button><button class="btn" data-a="import">Importar JSON</button></div>
    <p class="note">Se guarda al instante en este dispositivo${window.claude ? ' y en un espacio privado de este artefacto que solo tú puedes leer' : ''}. Nada se envía a ningún servidor. Las fotos nunca salen del dispositivo. Haz una exportación de vez en cuando como copia de seguridad.</p>
    <button class="btn danger full" data-a="resetAll" style="margin-top:8px">${ic('trash')} Borrar todos los datos</button></div>
  <div class="card"><h2>Usarla como app en el iPhone</h2><p class="sub">${window.claude ? 'Esta es la versión de Claude. Para usarla como app, abre la versión de GitHub en Safari y pulsa Compartir › “Añadir a pantalla de inicio”.' : 'Ábrela en Safari, pulsa Compartir › “Añadir a pantalla de inicio”. Se abre a pantalla completa y funciona sin conexión. Los datos viven en este iPhone: exporta un JSON de vez en cuando como copia.'}</p></div>`;
}

/* ========== gráficos ========== */
function drawCharts() {
  document.querySelectorAll('.fig[data-chart]').forEach(el => { const c = charts[el.dataset.chart]; if (!c) return; const s = el.querySelector('svg'); const W = el.clientWidth, H = el.clientHeight; if (!W) return;
    s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = c.type === 'bars' ? svgBars(c.data, W, H) : svgLine(c.data, W, H); });
}
function scaleY(vals, H, pad, zoom) {
  const v = vals.filter(x => x != null); let mn = Math.min(...v), mx = Math.max(...v);
  if (!zoom) mn = Math.min(0, mn); if (mn === mx) { mx += 1; mn -= zoom ? 1 : 0; }
  const span = mx - mn; if (zoom) { mn -= span * .15; mx += span * .15; } else mx += span * .1;
  return {mn, mx, y:val => pad.t + (H - pad.t - pad.b) * (1 - (val - mn) / (mx - mn))};
}
function axisLabels(labels, W, H, pad, x) {
  const n = labels.length; const step = Math.ceil(n / Math.max(2, Math.floor((W - pad.l) / 38)));
  return labels.map((l, i) => i % step === (n - 1) % step ? `<text x="${x(i)}" y="${H - 4}" fill="var(--dim)" font-size="10" text-anchor="middle">${esc(l)}</text>` : '').join('');
}
function svgLine(d, W, H) {
  const pad = {l:34, r:10, t:12, b:20}; const all = d.series.flatMap(s => s.vals).concat(d.limitLine || [], d.limitConst != null ? [d.limitConst] : []);
  if (!all.some(v => v != null)) return `<text x="${W / 2}" y="${H / 2}" fill="var(--mute)" font-size="13" text-anchor="middle">Sin datos todavía</text>`;
  const zoom = d.unit === 'kg' || d.unit === 'lb' || d.unit === 'cm' || d.unit === 'in'; const sc = scaleY(all, H, pad, zoom); const n = d.labels.length;
  const x = i => pad.l + (n <= 1 ? (W - pad.l - pad.r) / 2 : i * (W - pad.l - pad.r) / (n - 1));
  let g = ''; for (let i = 0; i <= 3; i++) { const v = sc.mn + (sc.mx - sc.mn) * i / 3; const yy = sc.y(v); g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${yy}" y2="${yy}" stroke="var(--line)" stroke-width="1"/><text x="${pad.l - 6}" y="${yy + 3}" fill="var(--dim)" font-size="10" text-anchor="end">${fmt(v, Math.abs(sc.mx - sc.mn) < 10 ? 1 : 0)}</text>`; }
  const path = vals => { let p = '', on = false; vals.forEach((v, i) => { if (v == null) { on = false; return; } p += (on ? 'L' : 'M') + x(i) + ' ' + sc.y(v) + ' '; on = true; }); return p; };
  if (d.limitLine) g += `<path d="${path(d.limitLine)}" stroke="var(--warn)" stroke-width="1.5" stroke-dasharray="4 4" fill="none"/>`;
  if (d.limitConst != null) g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${sc.y(d.limitConst)}" y2="${sc.y(d.limitConst)}" stroke="var(--warn)" stroke-dasharray="4 4"/>`;
  d.series.forEach((s, si) => { const col = si ? 'var(--mute)' : 'var(--acc)'; g += `<path d="${path(s.vals)}" stroke="${col}" stroke-width="${si ? 1.5 : 2.5}" fill="none" ${s.dash ? 'stroke-dasharray="5 4"' : ''} stroke-linejoin="round"/>`;
    s.vals.forEach((v, i) => { if (v != null && (d.dots || n < 20 || s.vals.filter(x => x != null).length < 3)) g += `<circle cx="${x(i)}" cy="${sc.y(v)}" r="${si ? 2.5 : 3.5}" fill="${col}"/>`; }); });
  const lastI = d.series[0].vals.map((v, i) => v != null ? i : -1).filter(i => i >= 0).pop();
  if (lastI != null) g += `<text x="${Math.min(x(lastI), W - pad.r - 4)}" y="${sc.y(d.series[0].vals[lastI]) - 8}" fill="var(--ink)" font-size="11" font-weight="600" text-anchor="end">${fmt(d.series[0].vals[lastI], 1)} ${esc(d.unit || '')}</text>`;
  return g + axisLabels(d.labels, W, H, pad, x);
}
function svgBars(d, W, H) {
  const pad = {l:34, r:8, t:14, b:20}; const all = d.vals.concat(d.limit != null ? [d.limit] : []);
  if (!d.vals.some(v => v != null)) return `<text x="${W / 2}" y="${H / 2}" fill="var(--mute)" font-size="13" text-anchor="middle">Sin datos todavía</text>`;
  const sc = scaleY(all, H, pad, d.zoom); const n = d.vals.length; const bw = (W - pad.l - pad.r) / n; const x = i => pad.l + bw * i + bw / 2;
  let g = ''; for (let i = 0; i <= 3; i++) { const v = sc.mn + (sc.mx - sc.mn) * i / 3; const yy = sc.y(v); g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${yy}" y2="${yy}" stroke="var(--line)"/><text x="${pad.l - 6}" y="${yy + 3}" fill="var(--dim)" font-size="10" text-anchor="end">${fmt(v, sc.mx - sc.mn < 10 ? 1 : 0)}</text>`; }
  d.vals.forEach((v, i) => { if (v == null) return; const y0 = sc.y(Math.max(sc.mn, d.zoom ? sc.mn : 0)), y1 = sc.y(v); const ok = d.limit == null ? true : d.goodAbove ? v >= d.limit : v <= d.limit;
    g += `<rect x="${x(i) - Math.min(18, bw * .32)}" y="${Math.min(y0, y1)}" width="${Math.min(36, bw * .64)}" height="${Math.max(2, Math.abs(y0 - y1))}" rx="4" fill="${ok ? 'var(--acc)' : 'var(--mute)'}" opacity="${ok ? 1 : .55}"><title>${esc(d.labels[i])}: ${fmt(v, 1)} ${esc(d.unit || '')}</title></rect>`;
    if (n <= 8) g += `<text x="${x(i)}" y="${y1 - 4}" fill="var(--ink)" font-size="10" text-anchor="middle">${fmt(v, d.zoom ? 1 : 0)}</text>`; });
  if (d.limit != null) g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${sc.y(d.limit)}" y2="${sc.y(d.limit)}" stroke="var(--warn)" stroke-dasharray="4 4"/>`;
  return g + axisLabels(d.labels, W, H, pad, x);
}
/* ========== acciones ========== */
let pendingSoft = null;
const typing = () => { const a = document.activeElement; return a && a.matches && a.matches('input:not([type=file]),textarea'); };
function soft(fn = render) { setTimeout(() => { if (typing()) pendingSoft = fn; else fn(); }, 60); }
document.addEventListener('focusout', () => setTimeout(() => { if (pendingSoft && !typing()) { const f = pendingSoft; pendingSoft = null; f(); } }, 120));
const D = k => day(k || todayK());
function setFlag(k, f) { const d = D(k); d.h = d.h || {}; d.h[f] = !d.h[f]; }
function libraryNames() { const s = new Set(Object.keys(TIPS)); Object.values(S.workouts).forEach(w => w.ex.forEach(e => s.add(e.name))); return [...s].sort((a, b) => a.localeCompare(b, 'es')); }
function findLib(name) { for (const w of Object.values(S.workouts)) { const e = w.ex.find(x => x.name === name); if (e) return e; } return null; }
function exInfoSheet(name) {
  const lib = findLib(name); const h = exHistory(name); const last = lastSetsFor(name);
  return `<h2>${esc(name)}</h2><p>${esc(TIPS[name] || 'Técnica controlada, recorrido completo cómodo y 1-2 repeticiones en reserva.')}</p>
  ${lib ? `<p class="sub">${esc(MUSCLES[lib.m] || '')} · ${esc(LOADS[lib.load] || '')} · descanso ${lib.comp ? '2-3' : '1-2'} min</p>` : ''}
  ${last ? `<p class="sub">Última vez (${parseKey(last.date).getDate()}/${parseKey(last.date).getMonth() + 1}): ${last.sets.map(t => `${fmt(num(t.w), 1)}×${esc(t.r)}`).join(' · ')}</p>` : '<p class="sub">Sin registros previos.</p>'}
  ${h.length > 1 ? chart('line', {labels:h.map(x => parseKey(x.date).getDate() + '/' + (parseKey(x.date).getMonth() + 1)), series:[{vals:h.map(x => r1(x.best))}], unit:'kg', dots:1}, 160) + '<p class="note">1RM estimado por sesión.</p>' : ''}
  <button class="btn full" data-a="closeSheet" style="margin-top:12px">Cerrar</button>`;
}
function exPickSheet(mode, i) {
  return `<h2>${mode === 'swap' ? 'Sustituir ejercicio' : 'Añadir ejercicio'}</h2><form data-form="exPick" data-mode="${mode}" data-i="${i ?? ''}">
  <label class="f"><span>Nombre</span><input name="name" list="exlib" required placeholder="Escribe o elige"><datalist id="exlib">${libraryNames().map(n => `<option value="${esc(n)}">`).join('')}</datalist></label>
  <div class="g2"><label class="f"><span>Músculo</span><select name="m">${Object.entries(MUSCLES).map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select></label><label class="f"><span>Tipo de carga</span><select name="load">${Object.entries(LOADS).map(([k, l]) => `<option value="${k}">${l.split(' (')[0]}</option>`).join('')}</select></label></div>
  ${mode === 'add' ? `<div class="g2"><label class="f"><span>Series</span><input name="sets" inputmode="numeric" value="3"></label><label class="f"><span>Repeticiones</span><input name="reps" value="10-12"></label></div>` : ''}
  <button class="btn pri full">${mode === 'swap' ? 'Sustituir' : 'Añadir'}</button></form>`;
}
function routineSheet(id) {
  const w = S.workouts[id]; if (!w) return '';
  return `<h2>Editar rutina</h2><label class="f"><span>Nombre</span><input data-c="wname" data-w="${id}" value="${esc(w.name)}"></label>
  ${w.ex.map((e, i) => `<div class="card" style="padding:12px;animation:none"><input data-c="wex" data-w="${id}" data-i="${i}" data-f="name" value="${esc(e.name)}" style="font-weight:600;margin-bottom:8px">
    <div class="g3"><label class="f"><span>Series</span><input data-c="wex" data-w="${id}" data-i="${i}" data-f="sets" inputmode="numeric" value="${e.sets}"></label><label class="f"><span>Reps</span><input data-c="wex" data-w="${id}" data-i="${i}" data-f="reps" value="${esc(e.reps)}"></label><label class="f"><span>Músculo</span><select data-c="wex" data-w="${id}" data-i="${i}" data-f="m">${Object.entries(MUSCLES).map(([k, l]) => `<option value="${k}" ${e.m === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
    <div class="row" style="gap:6px"><select data-c="wex" data-w="${id}" data-i="${i}" data-f="load">${Object.entries(LOADS).map(([k, l]) => `<option value="${k}" ${e.load === k ? 'selected' : ''}>${l.split(' (')[0]}</option>`).join('')}</select><select data-c="wex" data-w="${id}" data-i="${i}" data-f="comp" style="width:130px;flex:none"><option value="1" ${e.comp ? 'selected' : ''}>Compuesto</option><option value="0" ${e.comp ? '' : 'selected'}>Aislamiento</option></select>
    <button class="ib sm" data-a="wexMove" data-w="${id}" data-i="${i}" data-v="-1" aria-label="Subir">${ic('up')}</button><button class="ib sm" data-a="wexMove" data-w="${id}" data-i="${i}" data-v="1" aria-label="Bajar">${ic('down')}</button><button class="ib sm" data-a="wexDel" data-w="${id}" data-i="${i}" aria-label="Borrar">${ic('trash')}</button></div></div>`).join('')}
  <button class="btn full" data-a="wexAdd" data-w="${id}">${ic('plus')} Añadir ejercicio</button>
  <div class="g2" style="margin-top:10px"><button class="btn danger" data-a="wDel" data-w="${id}">Borrar rutina</button><button class="btn pri" data-a="closeSheet">Listo</button></div>
  <p class="note">Total: ${w.ex.reduce((a, e) => a + (+e.sets || 0), 0)} series. El volumen semanal se recalcula solo.</p>`;
}
function listEditor(title, rows, addA, note = '') { return `<h2>${title}</h2>${rows}<button class="btn full" data-a="${addA}" style="margin-top:6px">${ic('plus')} Añadir</button>${note ? `<p class="note">${note}</p>` : ''}<button class="btn pri full" data-a="closeSheet" style="margin-top:10px">Listo</button>`; }
function scheduleSheet() { return listEditor('Horario diario', [...S.schedule].sort((a, b) => toMin(a.t) - toMin(b.t)).map(x => `<div class="row" style="margin-bottom:8px"><input type="time" data-c="schf" data-id="${x.id}" data-f="t" value="${esc(x.t)}" style="width:110px;flex:none"><input data-c="schf" data-id="${x.id}" data-f="a" value="${esc(x.a)}"><button class="ib sm" data-a="schDel" data-id="${x.id}" aria-label="Borrar">${ic('trash')}</button></div>`).join(''), 'schAdd'); }
function reelsSheet() { return listEditor('Límites de reels', S.reels.map((r, i) => `<div class="row" style="margin-bottom:8px"><input data-c="reelf" data-i="${i}" data-f="l" value="${esc(r.l)}"><input data-c="reelf" data-i="${i}" data-f="w" inputmode="numeric" value="${r.w}" style="width:64px;flex:none" aria-label="Desde la semana"><input data-c="reelf" data-i="${i}" data-f="min" inputmode="numeric" value="${r.min}" style="width:76px;flex:none" aria-label="Minutos"><button class="ib sm" data-a="reelDel" data-i="${i}" aria-label="Borrar">${ic('trash')}</button></div>`).join(''), 'reelAdd', 'Columnas: nombre · desde la semana nº (0 = situación inicial) · minutos al día.'); }
function bedSheet() { return listEditor('Etapas de sueño', S.bed.map((b, i) => `<div class="row" style="margin-bottom:8px"><span style="width:70px">${i === S.bed.length - 1 ? 'Objetivo' : 'Etapa ' + (i + 1)}</span><input data-c="bedf" data-i="${i}" data-f="weeks" inputmode="numeric" value="${b.weeks}" style="width:70px" aria-label="Semanas"><span class="sub">sem.</span><input type="time" data-c="bedf" data-i="${i}" data-f="t" value="${esc(b.t)}"><button class="ib sm" data-a="bedDel" data-i="${i}" aria-label="Borrar">${ic('trash')}</button></div>`).join(''), 'bedAdd', 'La última etapa es el objetivo y se mantiene indefinidamente.'); }
function quickSheet(f, k) {
  const d = dayRO(k); const L = {steps:['Pasos de hoy','numeric',''], sleep:['Horas dormidas anoche','decimal','7,5'], screen:['Minutos de reels hoy','numeric','Mira Tiempo de uso en iOS'], water:['Litros de agua','decimal','2']}[f];
  return `<h2>${L[0]}</h2><form data-form="quick" data-f="${f}" data-k="${k}"><input name="v" inputmode="${L[1]}" value="${d[f] ?? ''}" placeholder="${L[2]}" autofocus><button class="btn pri full" style="margin-top:12px">Guardar</button></form>${f === 'screen' ? '<p class="note">Registro manual: la app no tiene acceso a los datos de Tiempo de uso de iOS.</p>' : ''}`;
}
function mealToggle(mid) {
  const k = todayK(), d = D(k); d.meals = d.meals || {}; d.mealSnap = d.mealSnap || {}; const m = S.menu.find(x => x.id === mid); const type = dayType(k);
  if (d.meals[mid]) { const sn = d.mealSnap[mid]; if (sn) for (const f in sn.inv) S.inv[f] = (S.inv[f] || 0) + sn.inv[f]; delete d.meals[mid]; delete d.mealSnap[mid]; }
  else { const inv = {}; for (const it of m.items) { const f = itemFood(it, k), q = itemQty(it, type); const have = S.inv[f] || 0; const take = Math.min(have, q); if (take > 0) { S.inv[f] = have - take; inv[f] = (inv[f] || 0) + take; } }
    d.meals[mid] = true; d.mealSnap[mid] = {inv, m:mealMacros(m, k, type)}; }
}
async function doExport() {
  const json = JSON.stringify(S, null, 1); const fn = `recomposicion-${todayK()}.json`;
  try { const dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null; if (dl) { await dl.save({filename:fn, data:json}); toast('Exportación lista'); return; } } catch (e) {}
  try { const blob = new Blob([json], {type:'application/json'}); const file = new File([blob], fn, {type:'application/json'});
    if (navigator.canShare && navigator.canShare({files:[file]})) { await navigator.share({files:[file], title:fn}); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fn; document.body.appendChild(a); a.click(); a.remove(); toast('Archivo descargado'); return; } catch (e) { if (e && e.name === 'AbortError') return; }
  openSheet(`<h2>Exportar datos</h2><p class="sub">Copia este texto y guárdalo en Notas o Archivos como copia de seguridad.</p><textarea id="expT" style="min-height:220px;font-size:12px">${esc(json)}</textarea><button class="btn pri full" data-a="copyExp" style="margin-top:10px">${ic('copy')} Copiar</button>`);
}
function importSheet() { return `<h2>Importar datos</h2><p class="sub">Sustituirá todos los datos actuales (puedes deshacer justo después).</p><label class="btn full" style="margin-bottom:10px">Elegir archivo .json<input type="file" accept=".json,application/json" data-c="impFile" style="display:none"></label><textarea id="impT" placeholder="…o pega aquí el JSON" style="min-height:140px;font-size:12px"></textarea><button class="btn pri full" data-a="impDo" style="margin-top:10px">Importar</button>`; }
function doImport(txt) {
  try { const o = JSON.parse(txt); if (!o || !o.profile || !o.foods || !o.menu) throw 0; withUndo('Datos importados', () => { const t = S.t; S = migrate(o); }); closeSheet(); }
  catch (e) { toast('Ese JSON no es una exportación válida de la app'); }
}
async function copyText(txt) { try { await navigator.clipboard.writeText(txt); toast('Copiado'); } catch (e) { openSheet(`<h2>Copiar</h2><p class="sub">Mantén pulsado y copia.</p><textarea style="min-height:260px;font-size:13px">${esc(txt)}</textarea>`); } }

const A = {
  tab:d => { ui.tab = d.v; closeSheet(); render(); window.scrollTo(0, 0); },
  sub:d => { ui.sub[d.s] = d.v; if (d.s && ui.tab !== d.s && TABS.some(t => t[0] === d.s)) ui.tab = d.s; render(); },
  closeSheet:() => closeSheet(),
  undo:() => { const f = undoFn; undoFn = null; $('#toast').classList.remove('on'); if (f) f(); },
  confirmOk:() => { const f = confirmFn; confirmFn = null; closeSheet(); if (f) f(); },
  quick:d => openSheet(quickSheet(d.v, d.k || todayK())),
  restDone:d => { setFlag(d.k || todayK(), 'train'); save(); render(); },
  habit:d => { setFlag(d.k || todayK(), d.v); save(); render(); },
  energy:d => { D().energy = +d.v; save(); render(); },
  goalsDay:d => { const k = ui.sub.goalsDay || todayK(); const n = key(addDays(parseKey(k), +d.v)); if (n <= todayK()) ui.sub.goalsDay = n; render(); },
  calDay:d => { ui.sub.goals = 'dia'; ui.sub.goalsDay = d.k; render(); window.scrollTo(0, 0); },
  calM:d => { const r = ui.sub.calM ? parseKey(ui.sub.calM) : new Date(); ui.sub.calM = key(new Date(r.getFullYear(), r.getMonth() + +d.v, 1)); render(); },
  wflag:d => { const x = D(d.k); x[d.v] = !x[d.v]; save(); render(); }, wflagB:d => A.wflag(d),
  goReview:() => { ui.tab = 'prog'; ui.sub.prog = 'rev'; render(); },
  lgToggle:d => { const g = S.longGoals.find(x => x.id === d.id); g.done = !g.done; save(); render(); },
  lgDel:d => withUndo('Meta borrada', () => { S.longGoals = S.longGoals.filter(x => x.id !== d.id); }),
  editSchedule:() => openSheet(scheduleSheet()),
  schAdd:() => { S.schedule.push({id:uid(), t:'12:00', a:'Nueva actividad'}); save(); openSheet(scheduleSheet()); },
  schDel:d => { S.schedule = S.schedule.filter(x => x.id !== d.id); save(); openSheet(scheduleSheet()); render(); },
  editReels:() => openSheet(reelsSheet()), reelAdd:() => { S.reels.push({w:(S.reels[S.reels.length - 1] || {w:0}).w + 1, min:60, l:'Nueva etapa'}); save(); openSheet(reelsSheet()); },
  reelDel:d => { if (S.reels.length > 2) S.reels.splice(+d.i, 1); save(); openSheet(reelsSheet()); render(); },
  editBed:() => openSheet(bedSheet()), bedAdd:() => { S.bed.splice(S.bed.length - 1, 0, {weeks:2, t:'01:30'}); save(); openSheet(bedSheet()); },
  bedDel:d => { if (S.bed.length > 1) S.bed.splice(+d.i, 1); save(); openSheet(bedSheet()); render(); },
  // entreno
  trainDay:d => { ui.sub.trainDay = +d.v; render(); },
  exInfo:d => openSheet(exInfoSheet(d.v)),
  toggleAdapt:() => { S.settings.adapt = !S.settings.adapt; save(); render(); },
  startW:d => { const go = () => { S.active = newSession(d.v); ui.tab = 'train'; save(); render(); window.scrollTo(0, 0); }; if (S.active) confirmBox('Ya hay una sesión abierta', 'Si empiezas otra, la actual se descartará.', 'Empezar nueva', go); else go(); },
  startFree:() => { if (S.active) { ui.tab = 'train'; render(); return; } S.active = newSession(''); save(); render(); },
  logCardioRest:() => openSheet(`<h2>Paseo o cardio de hoy</h2><form data-form="restCardio"><div class="g3"><label class="f"><span>Minutos</span><input name="min" inputmode="decimal" value="${esc((dayRO(todayK()).cardio || {}).min || '')}"></label><label class="f"><span>km/h</span><input name="speed" inputmode="decimal"></label><label class="f"><span>Inclin. %</span><input name="incline" inputmode="decimal"></label></div><label class="f"><span>Sensaciones</span><input name="feel"></label><button class="btn pri full">Guardar</button></form>`),
  pauseS:() => { const s = S.active; if (s.pausedAt) { s.pausedMs += Date.now() - s.pausedAt; s.pausedAt = null; } else s.pausedAt = Date.now(); save(); render(); },
  setDone:d => { const e = S.active.ex[+d.i], t = e.sets[+d.j]; t.done = !t.done; save(); render(); if (t.done && S.settings.autoRest) startRest(e.comp ? S.settings.restComp : S.settings.restIso); },
  addSet:d => { const e = S.active.ex[+d.i]; const l = e.sets[e.sets.length - 1]; e.sets.push({w:l ? l.w : '', r:'', rir:'', done:false}); save(); render(); },
  delSet:d => { const e = S.active.ex[+d.i]; if (e.sets.length) withUndo('Serie eliminada', () => e.sets.pop()); },
  rest:d => startRest(+d.v), restAdd:d => { rest.end += +d.v * 1000; tickRest(); }, restStop:() => { rest.end = 0; clearInterval(rest.int); $('#timer').classList.remove('on'); document.body.classList.remove('timing'); },
  exMenu:d => { const e = S.active.ex[+d.i]; openSheet(`<h2>${esc(e.name)}</h2><div class="list">
    <div class="li" data-a="exInfo" data-v="${esc(e.name)}">${ic('info')}<div class="t">Ver explicación e historial</div></div>
    <div class="li" data-a="exSwap" data-i="${d.i}">${ic('swap')}<div class="t">Sustituir ejercicio</div></div>
    <div class="li" data-a="exMove" data-i="${d.i}" data-v="-1">${ic('up')}<div class="t">Mover arriba</div></div>
    <div class="li" data-a="exMove" data-i="${d.i}" data-v="1">${ic('down')}<div class="t">Mover abajo</div></div>
    <div class="li" data-a="exDel" data-i="${d.i}" style="color:var(--bad)">${ic('trash')}<div class="t">Quitar de esta sesión</div></div></div>
    <label class="f" style="margin-top:12px"><span>Observaciones del ejercicio</span><textarea data-c="exNote" data-i="${d.i}">${esc(e.note)}</textarea></label><button class="btn pri full" data-a="closeSheet">Listo</button>`); },
  exSwap:d => openSheet(exPickSheet('swap', d.i)), addEx:() => openSheet(exPickSheet('add')),
  exMove:d => { const a = S.active.ex, i = +d.i, j = i + +d.v; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; save(); closeSheet(); render(); },
  exDel:d => { closeSheet(); withUndo('Ejercicio quitado', () => S.active.ex.splice(+d.i, 1)); },
  addCardio:() => { S.active.cardio = {min:'', speed:'', incline:'', feel:'', planned:0}; save(); render(); },
  discardS:() => confirmBox('Descartar sesión', 'Se perderán las series de esta sesión.', 'Descartar', () => { S.active = null; save(); render(); }),
  finishS:() => { const s = S.active; const fin = () => { if (s.pausedAt) { s.pausedMs += Date.now() - s.pausedAt; s.pausedAt = null; } s.endedAt = Date.now(); s.ex = s.ex.filter(e => e.sets.length); S.sessions.push(s); S.active = null; A.restStop(); save(); render(); openSheet(sessSummary(s, true)); };
    if (!sessStats(s).sets) confirmBox('Sin series completadas', '¿Finalizar igualmente? Marca ✓ en cada serie para que cuente.', 'Finalizar', fin); else fin(); },
  sessView:d => openSheet(sessSummary(S.sessions.find(s => s.id === d.id))),
  sessDel:d => { closeSheet(); confirmBox('Borrar sesión', 'Se eliminará del historial y de los récords.', 'Borrar', () => withUndo('Sesión borrada', () => { S.sessions = S.sessions.filter(s => s.id !== d.id); })); },
  editW:d => openSheet(routineSheet(d.v)),
  newW:() => { const id = 'w' + uid(); S.workouts[id] = {name:'Nueva rutina', ex:[]}; save(); openSheet(routineSheet(id)); },
  wexAdd:d => { S.workouts[d.w].ex.push(ex('Nuevo ejercicio', 3, '10-12', 'otro', 'maquina', 0)); save(); openSheet(routineSheet(d.w)); render(); },
  wexDel:d => { S.workouts[d.w].ex.splice(+d.i, 1); save(); openSheet(routineSheet(d.w)); render(); },
  wexMove:d => { const a = S.workouts[d.w].ex, i = +d.i, j = i + +d.v; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; save(); openSheet(routineSheet(d.w)); render(); },
  wDel:d => { closeSheet(); confirmBox('Borrar rutina', 'Los días que la usen pasarán a descanso.', 'Borrar', () => withUndo('Rutina borrada', () => { delete S.workouts[d.w]; S.plan.forEach(p => { if (p.w === d.w) p.w = ''; }); })); },
  // comida
  foodType:d => { ui.foodType = d.v; render(); },
  setDayType:d => { D().type = d.v; ui.foodType = null; save(); render(); },
  mealOpen:d => { ui.sub['meal-' + d.v] = !ui.sub['meal-' + d.v]; render(); },
  mealDone:d => { mealToggle(d.v); save(); render(); },
  itemEdit:d => openSheet(itemSheet(d.m, +d.i)),
  itemSave:d => { const it = S.menu.find(m => m.id === d.m).items[+d.i]; const q = num($('#iq').value), qr = num($('#iqr').value); if (q == null) return; it.q = q; if (qr == null || qr === q) delete it.qr; else it.qr = qr; save(); closeSheet(); render(); toast('Cantidades guardadas'); },
  itemSwap:d => { const it = S.menu.find(m => m.id === d.m).items[+d.i]; const ratio = it.qr != null && it.q ? it.qr / it.q : null; const nf = food(d.f); it.f = d.f; it.q = +d.q; if (ratio != null) it.qr = nf && nf.unit === 'ud' ? Math.round(it.q * ratio) : Math.round(it.q * ratio / 5) * 5; delete it.rot; save(); closeSheet(); render(); toast('Ingrediente sustituido'); },
  itemRot:d => { const it = S.menu.find(m => m.id === d.m).items[+d.i]; let r = it.rot && it.rot.length ? [...it.rot] : [it.f]; if (r.includes(d.f)) { if (r.length > 1) r = r.filter(x => x !== d.f); } else r.push(d.f); if (r.length > 1) { it.rot = r; it.f = r[0]; } else { it.f = r[0]; delete it.rot; } save(); openSheet(itemSheet(d.m, +d.i)); render(); },
  itemDel:d => { closeSheet(); withUndo('Ingrediente quitado', () => S.menu.find(m => m.id === d.m).items.splice(+d.i, 1)); },
  itemAdd:d => openSheet(`<h2>Añadir ingrediente</h2>` + foodPicker('itemPick', `data-m="${d.m}"`)),
  itemPick:d => { const m = S.menu.find(x => x.id === d.m); const fd = food(d.f); m.items.push({f:d.f, q:fd.unit === 'ud' ? 1 : 100}); save(); render(); openSheet(itemSheet(d.m, m.items.length - 1)); },
  mealEdit:d => { const m = S.menu.find(x => x.id === d.m); openSheet(`<h2>Editar comida</h2><form data-form="mealEdit" data-m="${m.id}"><label class="f"><span>Nombre</span><input name="name" value="${esc(m.name)}"></label><label class="f"><span>Plato</span><input name="title" value="${esc(m.title)}"></label><label class="f"><span>Hora</span><input type="time" name="t" value="${esc(m.t)}"></label><button class="btn pri full">Guardar</button></form>`); },
  favSave:d => { const m = S.menu.find(x => x.id === d.m); S.favs.push({name:m.title, meal:m.id, items:clone(m.items), at:todayK()}); save(); render(); toast('Guardada como favorita'); },
  favApply:d => { const f = S.favs[+d.i]; const m = S.menu.find(x => x.id === f.meal); if (!m) return; withUndo('Alternativa aplicada', () => { m.items = clone(f.items); m.title = f.name; }); },
  favDel:d => withUndo('Favorita borrada', () => S.favs.splice(+d.i, 1)),
  addExtra:() => openSheet(`<h2>Añadir alimento extra</h2>` + foodPicker('extraPick')),
  extraPick:d => { const fd = food(d.f); openSheet(`<h2>${esc(fd.name)}</h2><form data-form="extraAdd" data-f="${fd.id}"><label class="f"><span>Cantidad (${fd.unit === 'ud' ? 'unidades' : 'g'})</span><input name="q" inputmode="decimal" value="${fd.unit === 'ud' ? 1 : 100}" required></label><button class="btn pri full">Añadir a hoy</button></form>`); },
  delExtra:d => withUndo('Extra quitado', () => D().extras.splice(+d.i, 1)),
  foodNew:() => openSheet(foodForm(null)), foodEdit:d => openSheet(foodForm(food(d.f))),
  foodDel:d => { const used = S.menu.some(m => m.items.some(it => it.f === d.f || (it.rot || []).includes(d.f))); if (used) { toast('Está en el menú: sustitúyelo antes de borrarlo'); return; } closeSheet(); withUndo('Alimento borrado', () => { S.foods = S.foods.filter(f => f.id !== d.f); }); },
  goFoodDB:() => { ui.tab = 'food'; ui.sub.food = 'db'; render(); window.scrollTo(0, 0); },
  // compra
  shopBuy:d => { const sh = S.shop; if (d.f in sh.bought) { S.inv[d.f] = Math.max(0, (S.inv[d.f] || 0) - sh.bought[d.f]); delete sh.bought[d.f]; } else { const r = shopRows().find(x => x.f.id === d.f); const amt = r ? r.buy : 0; S.inv[d.f] = (S.inv[d.f] || 0) + amt; sh.bought[d.f] = amt; } save(); render(); },
  shopRow:d => openSheet(foodForm(food(d.f))),
  manToggle:d => { const x = S.shop.manual[+d.i]; x.done = !x.done; save(); render(); },
  manDel:d => withUndo('Producto quitado', () => S.shop.manual.splice(+d.i, 1)),
  shopCopy:() => copyText(shopText()),
  shopReset:() => confirmBox('Reiniciar la compra', 'Se quitan las marcas de comprado. La despensa no cambia.', 'Reiniciar', () => withUndo('Compra reiniciada', () => { S.shop.bought = {}; S.shop.manual.forEach(x => x.done = false); })),
  invPick:d => { const fd = food(d.f); openSheet(`<h2>${esc(fd.name)}</h2><form data-form="invAdd" data-f="${fd.id}"><label class="f"><span>Cantidad a sumar (${fd.unit === 'ud' ? 'unidades' : 'g'})</span><input name="q" inputmode="decimal" required></label><button class="btn pri full">Añadir a la despensa</button></form>`); },
  // progreso
  measDel:d => withUndo('Medida borrada', () => { S.measures = S.measures.filter(m => m.date !== d.v); }),
  revView:d => { const r = S.reviews.find(x => x.week === d.v); openSheet(`<h2>Semana del ${parseKey(r.week).getDate()}/${parseKey(r.week).getMonth() + 1}</h2>${Object.entries(r.a).filter(([, v]) => v).map(([k, v]) => `<p><b>${esc(k)}</b><br><span class="sub">${esc(v)}</span></p>`).join('') || '<p class="sub">Sin respuestas.</p>'}<button class="btn full" data-a="closeSheet">Cerrar</button>`); },
  sugYes:d => { const n = +d.d; withUndo('Calorías ajustadas', () => { for (const t of ['train', 'rest']) { S.targets[t].kcal += n; S.targets[t].c += Math.round(n / 4); } S.suggestions.push({id:d.v, d:n, ok:true, date:todayK()}); }); },
  sugNo:d => { S.suggestions.push({id:d.v, d:+d.d, ok:false, date:todayK()}); save(); render(); },
  phView:d => { const p = PH.list.find(x => x.id === d.v); if (!p) return; openSheet(`<h2>Foto del ${parseKey(p.date).getDate()}/${parseKey(p.date).getMonth() + 1}</h2><img src="${p.src}" alt="" style="width:100%;border-radius:16px"><div class="g2" style="margin-top:12px"><button class="btn danger" data-a="phDel" data-v="${p.id}">Borrar</button><button class="btn pri" data-a="closeSheet">Cerrar</button></div>`); },
  phDel:d => { closeSheet(); confirmBox('Borrar foto', 'No se puede deshacer.', 'Borrar', async () => { await phDel(d.v); render(); }); },
  // ajustes
  theme:d => { S.settings.theme = d.v; save(); render(); },
  export:() => doExport(), copyExp:() => copyText($('#expT').value),
  import:() => openSheet(importSheet()), impDo:() => doImport($('#impT').value),
  resetAll:() => confirmBox('Borrar todos los datos', 'Se borrarán historial, medidas, despensa y ajustes. Podrás deshacer justo después.', 'Borrar todo', () => withUndo('Datos borrados', () => { S = defaultState(); }))
};
const C = {
  dayf:el => { const d = D(el.dataset.k), f = el.dataset.f; let v = el.value.trim();
    if (['steps', 'screen', 'energy'].includes(f)) v = v === '' ? null : Math.round(num(v)); else if (['sleep', 'water'].includes(f)) v = num(v);
    if (v == null || v === '') delete d[f]; else d[f] = v;
    if (f === 'bedAt' && v && d.sleep == null) { const s = (toMin(S.targets.wake) - toMin(v) + 1440) % 1440; d.sleep = r1(s / 60); }
    save(); if (!el.closest('#sheet')) soft(); },
  set:el => { const t = S.active.ex[+el.dataset.i].sets[+el.dataset.j]; t[el.dataset.f] = el.value.trim().replace(',', '.'); save(); },
  cardio:el => { S.active.cardio[el.dataset.f] = el.value.trim(); save(); },
  sessNote:el => { S.active.notes = el.value; save(); },
  exNote:el => { S.active.ex[+el.dataset.i].note = el.value; save(); render(); },
  progEx:el => { ui.progEx = el.value; render(); },
  wname:el => { S.workouts[el.dataset.w].name = el.value; save(); soft(); },
  wex:el => { const e = S.workouts[el.dataset.w].ex[+el.dataset.i]; const f = el.dataset.f; e[f] = f === 'sets' ? Math.max(0, parseInt(el.value) || 0) : f === 'comp' ? el.value === '1' : el.value; save(); soft(() => { render(); openSheet(routineSheet(el.dataset.w)); }); },
  planf:el => { const p = S.plan[+el.dataset.i]; if (el.dataset.f === 'w') { p.w = el.value; if (!el.value) p.l = p.l || 'Descanso'; } else p.cardio = parseInt(el.value) || 0; save(); render(); },
  prof:el => { const f = el.dataset.f; S.profile[f] = ['name', 'start', 'exp', 'activity'].includes(f) ? el.value : num(el.value); save(); soft(); },
  tgt:el => { S.targets[el.dataset.t][el.dataset.f] = num(el.value) || 0; save(); soft(); },
  tg:el => { const f = el.dataset.f; S.targets[f] = f === 'wake' ? el.value : num(el.value); save(); soft(); },
  set_:null,
  shopN:el => { S.shop[el.dataset.f] = Math.max(0, parseInt(el.value) || 0); save(); soft(); },
  inv:el => { const v = num(el.value); if (v == null) delete S.inv[el.dataset.f]; else S.inv[el.dataset.f] = v; save(); soft(); },
  schf:el => { const x = S.schedule.find(s => s.id === el.dataset.id); x[el.dataset.f] = el.value; save(); soft(); },
  reelf:el => { const r = S.reels[+el.dataset.i]; r[el.dataset.f] = el.dataset.f === 'l' ? el.value : parseInt(el.value) || 0; save(); soft(); },
  bedf:el => { const b = S.bed[+el.dataset.i]; b[el.dataset.f] = el.dataset.f === 't' ? el.value : parseInt(el.value) || 0; save(); soft(); },
  impFile:el => { const f = el.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => doImport(String(r.result)); r.readAsText(f); },
  phAdd:el => { const f = el.files[0]; if (!f) return; const img = new Image(); const url = URL.createObjectURL(f);
    img.onload = async () => { const sc = Math.min(1, 1000 / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = img.width * sc; c.height = img.height * sc; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      try { await phPut({id:uid(), date:todayK(), src:c.toDataURL('image/jpeg', .8)}); render(); toast('Foto guardada en este dispositivo'); } catch (e) { toast('No se pudo guardar la foto'); } };
    img.src = url; }
};
C.set_ = undefined;
// ajustes generales usan data-c="set" en Ajustes: distinguir por contexto
const setSession = C.set;
C.set = el => { if (el.dataset.i != null && el.dataset.j != null) return setSession(el); const f = el.dataset.f; S.settings[f] = f === 'units' ? el.value : f === 'autoRest' ? el.value === '1' : num(el.value); save(); soft(); };
const FORMS = {
  lgAdd:(f, fd) => { S.longGoals.push({id:uid(), t:fd.get('t'), done:false}); save(); render(); },
  quick:(f, fd) => { const k = f.dataset.k, fl = f.dataset.f; let v = num(fd.get('v')); if (v != null && (fl === 'steps' || fl === 'screen')) v = Math.round(v); const d = D(k); if (v == null) delete d[fl]; else d[fl] = v; save(); closeSheet(); render(); },
  exPick:(f, fd) => { const name = fd.get('name').trim(); const lib = findLib(name); const m = lib ? lib.m : fd.get('m'), load = lib ? lib.load : fd.get('load');
    if (f.dataset.mode === 'swap') { const e = S.active.ex[+f.dataset.i]; Object.assign(e, {name, m, load, comp:lib ? lib.comp : false}); const last = lastSetsFor(name); e.sets.forEach((t, j) => { if (!t.done) t.w = last && last.sets[j] ? last.sets[j].w : ''; }); }
    else { const n = Math.max(1, parseInt(fd.get('sets')) || 3); const last = lastSetsFor(name); S.active.ex.push({id:uid(), name, m, load, comp:lib ? lib.comp : false, reps:fd.get('reps') || '10-12', note:'', sets:[...Array(n)].map((_, j) => ({w:last && last.sets[j] ? last.sets[j].w : '', r:'', rir:'', done:false}))}); }
    save(); closeSheet(); render(); },
  restCardio:(f, fd) => { D().cardio = Object.fromEntries(fd.entries()); save(); closeSheet(); render(); toast('Cardio registrado'); },
  mealEdit:(f, fd) => { const m = S.menu.find(x => x.id === f.dataset.m); m.name = fd.get('name'); m.title = fd.get('title'); m.t = fd.get('t'); save(); closeSheet(); render(); },
  extraAdd:(f, fd) => { const q = num(fd.get('q')); if (!q) return; const d = D(); (d.extras = d.extras || []).push({f:f.dataset.f, q}); save(); closeSheet(); render(); },
  foodSave:(f, fd) => { const id = f.dataset.f; const o = id ? food(id) : {id:'f' + uid()}; const n = k => num(fd.get(k));
    Object.assign(o, {name:fd.get('name').trim(), brand:fd.get('brand').trim(), cat:fd.get('cat'), unit:fd.get('unit'), ug:n('ug'), pack:n('pack'), price:n('price'), packName:fd.get('packName').trim(), kcal:n('kcal') || 0, p:n('p') || 0, c:n('c') || 0, f:n('f') || 0, fib:n('fib'), kind:fd.get('kind'), est:!!fd.get('est')});
    if (o.unit === 'ud' && !o.ug) { toast('Indica los gramos por unidad'); return; }
    if (!id) S.foods.push(o); save(); closeSheet(); render(); toast('Alimento guardado'); },
  manAdd:(f, fd) => { S.shop.manual.push({name:fd.get('name').trim(), qty:fd.get('qty').trim(), done:false}); save(); render(); },
  invAdd:(f, fd) => { const q = num(fd.get('q')); if (!q) return; S.inv[f.dataset.f] = (S.inv[f.dataset.f] || 0) + q; save(); closeSheet(); render(); },
  measure:(f, fd) => { const date = fd.get('date') || todayK(); const g = k => num(fd.get(k)); const o = {date, weight:wIn(g('weight')), waist:cIn(g('waist')), chest:cIn(g('chest')), arm:cIn(g('arm')), leg:cIn(g('leg'))};
    if (['weight', 'waist', 'chest', 'arm', 'leg'].every(k => o[k] == null)) { toast('Introduce al menos una medida'); return; }
    const i = S.measures.findIndex(m => m.date === date); if (i >= 0) { for (const k in o) if (o[k] == null) delete o[k]; Object.assign(S.measures[i], o); } else S.measures.push(o); save(); render(); toast('Medidas guardadas'); },
  review:(f, fd) => { const wid = key(mondayOf(new Date())); const a = Object.fromEntries(fd.entries()); const i = S.reviews.findIndex(r => r.week === wid); const o = {week:wid, date:todayK(), a, stats:weekStats(weekKeys())}; if (i >= 0) S.reviews[i] = o; else S.reviews.push(o); save(); render(); toast('Revisión guardada'); }
};

/* ========== eventos ========== */
document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (!el) return; const a = A[el.dataset.a]; if (!a) return; e.preventDefault(); a(el.dataset, el, e); });
document.addEventListener('change', e => { const el = e.target.closest('[data-c]'); if (el && C[el.dataset.c]) C[el.dataset.c](el); });
document.addEventListener('submit', e => { const f = e.target.closest('form[data-form]'); if (!f) return; e.preventDefault(); const fn = FORMS[f.dataset.form]; if (fn) fn(f, new FormData(f)); });
document.addEventListener('input', e => { const c = e.target.dataset && e.target.dataset.c; if ((c === 'set' && e.target.dataset.j != null) || c === 'cardio') { C[c](e.target); return; } if (c !== 'pickFilter') return; const q = e.target.value.toLowerCase(); document.querySelectorAll('#pickList [data-name]').forEach(x => x.style.display = x.dataset.name.includes(q) ? '' : 'none'); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.tile[data-a],[role=button][data-a]')) { e.preventDefault(); e.target.click(); } });
window.addEventListener('resize', () => drawCharts());
document.addEventListener('visibilitychange', () => { if (!document.hidden) { render(); } });

render();
(function waitClaude(n) { if (window.claude && window.claude.use) initCloud(); else if (n < 20) setTimeout(() => waitClaude(n + 1), 250); })(0);
}
