const COURSES = [{"id": "aritmetica", "title": "Aritmética", "category": "Matemáticas", "desc": "Operaciones, porcentajes, reglas de tres y problemas aplicados.", "link": "https://drive.google.com/drive/folders/1-example-aritmetica"}, {"id": "algebra", "title": "Álgebra", "category": "Matemáticas", "desc": "Ecuaciones, sistemas, polinomios y factorización.", "link": "https://drive.google.com/drive/folders/1-example-algebra"}, {"id": "geometria", "title": "Geometría", "category": "Matemáticas", "desc": "Figuras, teoremas, áreas y volúmenes.", "link": "https://drive.google.com/drive/folders/1-example-geometria"}, {"id": "trigonometria", "title": "Trigonometría", "category": "Matemáticas", "desc": "Funciones trigonométricas, identidades y triángulos.", "link": "https://drive.google.com/drive/folders/1-example-trigonometria"}, {"id": "razonamiento_m", "title": "Razonamiento Matemático", "category": "Razonamiento", "desc": "Problemas numéricos y estrategias de resolución.", "link": "https://drive.google.com/drive/folders/1-example-rm"}, {"id": "razonamiento_v", "title": "Razonamiento Verbal", "category": "Razonamiento", "desc": "Comprensión lectora, analogías, sinónimos y antónimos. Recursos originales y ejercicios.", "link": "https://denismatcv.blogspot.com/p/razonamiento-verbal.html"}, {"id": "razonamiento_l", "title": "Razonamiento Lógico", "category": "Razonamiento", "desc": "Series, patrones, lógica proposicional y problemas deductivos.", "link": "https://drive.google.com/drive/folders/1-example-rl"}, {"id": "gramatica", "title": "Gramática", "category": "Lenguaje", "desc": "Ortografía, morfología y sintaxis para una redacción correcta.", "link": "https://drive.google.com/drive/folders/1-example-gramatica"}, {"id": "literatura", "title": "Literatura", "category": "Lenguaje", "desc": "Análisis de obras, movimientos y autores relevantes.", "link": "https://drive.google.com/drive/folders/1-example-literatura"}, {"id": "fisica", "title": "Física", "category": "Ciencias", "desc": "Mecánica, electricidad, termodinámica y ondas.", "link": "https://drive.google.com/drive/folders/1-example-fisica"}, {"id": "quimica", "title": "Química", "category": "Ciencias", "desc": "Estructura de la materia, reacciones y estequiometría.", "link": "https://drive.google.com/drive/folders/1-example-quimica"}, {"id": "biologia", "title": "Biología", "category": "Ciencias", "desc": "Células, genética, ecología y anatomía básica.", "link": "https://drive.google.com/drive/folders/1-example-biologia"}, {"id": "historia", "title": "Historia del Perú", "category": "Sociales", "desc": "Líneas de tiempo, procesos y personajes clave de la historia peruana.", "link": "https://drive.google.com/drive/folders/1-example-historia"}, {"id": "geografia", "title": "Geografía y Cívica", "category": "Sociales", "desc": "Geografía física, política y formación ciudadana.", "link": "https://drive.google.com/drive/folders/1-example-geografia"}, {"id": "economia", "title": "Economía", "category": "Sociales", "desc": "Conceptos básicos: oferta, demanda, inflación y consumo.", "link": "https://drive.google.com/drive/folders/1-example-economia"}];

const grid = document.getElementById('grid');
const search = document.getElementById('search');
const filter = document.getElementById('filter');
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

// Build course card
function makeCard(c){
  const el = document.createElement('div');
  el.className = 'card';
  el.innerHTML = '<h3>'+c.title+'</h3><p>'+c.desc+'</p><div class="meta"><span>'+c.category+'</span></div><div style="margin-top:auto;display:flex;gap:8px"><a class="btn primary" href="'+c.link+'" target="_blank" rel="noopener">Ver recursos</a><button class="btn outline" data-id="'+c.id+'">Detalles</button></div>';
  const btn = el.querySelector('button');
  if(btn) btn.addEventListener('click', ()=> openModal(c));
  return el;
}

function render(list){
  grid.innerHTML = '';
  list.forEach(c => grid.appendChild(makeCard(c)));
}

function applyFilters(){
  const q = (search.value || '').toLowerCase();
  const cat = filter.value;
  let list = COURSES.slice();
  if(cat !== 'Todas') list = list.filter(x => x.category === cat);
  if(q) list = list.filter(x => (x.title + ' ' + x.desc + ' ' + x.category).toLowerCase().includes(q));
  render(list);
}

// Modal opens details in new tab (popup)
function openModal(c){
  const html = '<div style="padding:18px;font-family:Arial,Helvetica,sans-serif"><h2>'+c.title+'</h2><p><strong>Categoría:</strong> '+c.category+'</p><p>'+c.desc+'</p><p><a href="'+c.link+'" target="_blank" class="btn primary">Abrir recurso</a></p></div>';
  const win = window.open('', '_blank', 'noopener');
  if(win){
    win.document.write(html);
    win.document.title = c.title + " — EducaNet";
    win.document.close();
  } else {
    alert('Permite abrir ventanas emergentes para ver detalles.');
  }
}

search.addEventListener('input', applyFilters);
filter.addEventListener('change', applyFilters);

render(COURSES);

// Contact form simulated
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = new FormData(form);
    formMsg.textContent = 'Gracias ' + data.get('name') + ', te responderemos a ' + data.get('email') + '.';
    form.reset();
    setTimeout(()=> formMsg.textContent = '', 5000);
  });
}

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', ()=>{
  document.documentElement.classList.toggle('darkmode');
  if(document.documentElement.classList.contains('darkmode')){
    localStorage.setItem('educanet_theme','dark');
  } else {
    localStorage.removeItem('educanet_theme');
  }
});
