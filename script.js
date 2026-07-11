const agenda = [
  { time: '08:00 - 09:00', title: 'Registration', description: 'Registration and breakfast.' },
  { time: '09:00 - 10:00', title: 'Presentation', description: 'Presentation about event and rules. Building teams.' },
  { time: '10:00 - 13:00', title: 'Start!', description: 'Testing marathon start.' },
  { time: '13:00 - 13:30', title: 'Lunch', description: 'Quick lunch to get more power for testing.' },
  { time: '13:30 - 18:30', title: 'Testing marathon', description: 'More testing after lunch.' },
  { time: '18:30 - 19:00', title: 'Dinner', description: 'Dinner time.' },
  { time: '19:00 - 20:00', title: 'Finish!', description: 'Announcing winners.' }
];

const prizes = [
  { title: 'Best Team', image: 'assets/iphone8.png', prize: 'iPad 32GB Space Gray', note: 'for every team member', main: true },
  { title: 'Best QA – MVT (Most Valuable Tester)', image: 'assets/tablet.png', prize: 'Lenovo Miix' },
  { title: 'Best Security Bug', image: 'assets/huawei.png', prize: 'Huawei P10' },
  { title: 'Best Usability Bug', image: 'assets/xbox.png', prize: 'Microsoft Xbox One S' },
  { title: 'Best Bug Report', image: 'assets/paperwhite.png', prize: 'Amazon Kindle Paperwhite' },
  { title: 'Most Popular Tester', image: 'assets/galaxya.png', prize: 'Samsung Galaxy A5' }
];

const winners = [
  {
    category: 'Best Team',
    image: 'assets/bestteam.png',
    people: [
      'Ugne Pangoniene — SQA Automation Engineer at LinearScope, LLC.',
      'Kristina Gedminiene — Technology Manager at CGI Lithuania.',
      'Laura Stumbraitė — QA Engineer at Adform.',
      'Marjan Pečiukonis — Software Test Automation Engineer at TIA Technology.',
      'Kristina Bentnoriute — Solution Developer at SEB Global Services.'
    ]
  },
  {
    category: 'Best QA – MVT (Most Valuable Tester)',
    image: 'assets/mvt.png',
    people: ['Simona Gaidyte — Quality assurance specialist at MobileLife by Danske Bank.']
  },
  {
    category: 'Best Security Bug',
    image: 'assets/bestsecuritybug.png',
    people: ['Egidijus Lileika — C++ Developer at TeleSoftas.']
  },
  {
    category: 'Best Usability Bug',
    image: 'assets/bestusabilitybug.png',
    people: ['Margarita Dikariova — Senior Test Analyst at MobileLife by Danske Bank.']
  },
  {
    category: 'Best Bug Report',
    image: 'assets/bestbugreport.png',
    people: ['Monika Makusaitė — QA Engineer at Baltic Amadeus.']
  },
  {
    category: 'Most Popular Tester',
    image: 'assets/mostpopulartester.png',
    people: ['Kestutis Leskevicius — Experienced Test Specialist.']
  }
];

const referees = [
  { name: 'Rimvydas Petkus', image: 'assets/rpetkus.png', position: 'Lead Test Manager' },
  { name: 'Sergejus Bartos', image: 'assets/sbartos.png', position: 'QA Team Lead' },
  { name: 'Vaidas Kavaliunas', image: 'assets/vkavaliunas.png', position: 'QA Lead / Test Automation Architect' },
  { name: 'Dmitrij Parchomenko', image: 'assets/dparchomenko.png', position: 'QA Lead / Senior QA Engineer' },
  { name: 'Simonas Razminas', image: 'assets/srazminas.png', position: 'Head of Quality' }
];

const faq = [
  { title: 'What is Testing Marathon?', description: 'Testing Marathon is like a hackathon but for testers. The goal of a Testing Marathon is to test software during a given time. The event was free of charge, but all participants had to register in advance.' },
  { title: 'Who can participate?', description: 'Anyone who loves software testing. For participation, candidates needed to register and wait for confirmation.' },
  { title: 'Do I need to have a team?', description: 'No. Organizers helped to build a team on demand.' },
  { title: 'Does it cost to attend?', description: 'It was totally free to all attendees.' },
  { title: 'Do I need to bring my own devices?', description: 'Yes. Participants were asked to bring all devices that could help them test. Laptop and smartphones were highly recommended.' },
  { title: 'What testing methods and techniques were used?', description: 'Any testing methods and techniques that helped to find bugs. Participants could bring laptops and any software they had.' },
  { title: 'What was the schedule for the day?', description: 'The full schedule is preserved in the agenda section of this archive.' },
  { title: 'Was this a competition?', description: 'Yes. However, everyone received some prizes.' },
  { title: 'How were winners selected?', description: 'Referees evaluated each registered bug from -1 to 5 points. Only the average point was assigned to registered issues. Example: if five referees gave 3, 2, 4, 2 and 1 points, then (3+2+4+2+1)/5 = 2.4 points went to the tester and team who registered that bug.' },
  { title: 'Who was behind this?', description: 'Testing Marathon was organized by a group of volunteers passionate about software testing.' },
  { title: 'Who donated prizes?', description: 'Sponsors provided prizes and software for testing. Sponsors were announced during the event so that no one could prepare or get advantages before the event.' }
];

function el(tag, className, html) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html !== undefined) node.innerHTML = html;
  return node;
}

function imageWithFallback(src, alt) {
  const img = document.createElement('img');
  img.src = src;
  img.alt = alt;
  img.loading = 'lazy';
  img.onerror = () => {
    img.onerror = null;
    img.src = 'assets/testingmarathon-logo.png';
    img.classList.add('fallback-image');
  };
  return img;
}

function renderAgenda() {
  const root = document.getElementById('agendaList');
  agenda.forEach(item => {
    const row = el('article', 'timeline-item');
    row.innerHTML = `<time>${item.time}</time><div><h3>${item.title}</h3><p>${item.description}</p></div>`;
    root.appendChild(row);
  });
}

function renderPrizes() {
  const root = document.getElementById('prizeList');
  prizes.forEach(item => {
    const card = el('article', 'card prize-card');
    card.appendChild(imageWithFallback(item.image, item.title));
    const tag = item.main ? '<span class="tag">Main team prize</span>' : '';
    card.insertAdjacentHTML('beforeend', `${tag}<h3>${item.title}</h3><p><strong>${item.prize}</strong>${item.note ? `<br>${item.note}` : ''}</p>`);
    if (item.missing) card.insertAdjacentHTML('beforeend', `<p class="asset-note">Optional asset: <code>${item.image}</code></p>`);
    root.appendChild(card);
  });
}

function renderWinners() {
  const root = document.getElementById('winnerList');
  winners.forEach(item => {
    const row = el('article', 'winner-row');
    row.appendChild(imageWithFallback(item.image, item.category));
    const copy = el('div');
    copy.innerHTML = `<h3>${item.category}</h3><ul>${item.people.map(person => `<li>${person}</li>`).join('')}</ul>`;
    row.appendChild(copy);
    root.appendChild(row);
  });
}

function renderReferees() {
  const root = document.getElementById('refereeList');
  referees.forEach(person => {
    const card = el('article', 'card person-card');
    card.appendChild(imageWithFallback(person.image, person.name));
    card.insertAdjacentHTML('beforeend', `<h3>${person.name}</h3><p>${person.position}</p>`);
    root.appendChild(card);
  });
}

function renderFaq() {
  const root = document.getElementById('faqList');
  faq.forEach((item, index) => {
    const wrapper = el('article', 'faq-item');
    const button = el('button', '', `<span>${item.title}</span><span aria-hidden="true">+</span>`);
    button.type = 'button';
    button.setAttribute('aria-expanded', 'false');
    const answer = el('div', 'faq-answer', `<p>${item.description}</p>`);
    button.addEventListener('click', () => {
      const isOpen = wrapper.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
      button.querySelector('span:last-child').textContent = isOpen ? '−' : '+';
    });
    wrapper.appendChild(button);
    wrapper.appendChild(answer);
    if (index === 0) {
      wrapper.classList.add('open');
      button.setAttribute('aria-expanded', 'true');
      button.querySelector('span:last-child').textContent = '−';
    }
    root.appendChild(wrapper);
  });
}

function setupNavigation() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function init() {
  document.getElementById('year').textContent = new Date().getFullYear();
  setupNavigation();
  renderAgenda();
  renderPrizes();
  renderWinners();
  renderReferees();
  renderFaq();
}

document.addEventListener('DOMContentLoaded', init);
