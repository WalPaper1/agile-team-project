// KAN-20 — Publier un nouvel événement.
// Les événements sont partagés entre les pages via le localStorage (clé "events").
// Format : { titre, date, lieu, places, description }

function getEvents() {
  return JSON.parse(localStorage.getItem('events') || '[]');
}

function saveEvents(events) {
  localStorage.setItem('events', JSON.stringify(events));
}

function afficherMessage(texte, type) {
  const message = document.getElementById('message');
  message.textContent = texte;
  message.className = `message ${type}`;
}

function formaterDate(dateIso) {
  return new Date(dateIso + 'T00:00:00').toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
}

function afficherEvenements() {
  const liste = document.getElementById('listeEvenements');
  liste.innerHTML = '';
  const events = getEvents().sort((a, b) => a.date.localeCompare(b.date));

  if (events.length === 0) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'Aucun événement publié pour le moment.';
    liste.appendChild(li);
    return;
  }

  for (const ev of events) {
    const li = document.createElement('li');
    const titre = document.createElement('p');
    titre.className = 'event-title';
    titre.textContent = ev.titre;
    const infos = document.createElement('p');
    infos.className = 'event-meta';
    infos.textContent = `${formaterDate(ev.date)} · ${ev.lieu} · ${ev.places} places`;
    li.append(titre, infos);
    liste.appendChild(li);
  }
}

document.getElementById('formPublier').addEventListener('submit', function (e) {
  e.preventDefault();
  const ev = {
    titre: document.getElementById('titre').value.trim(),
    date: document.getElementById('date').value,
    lieu: document.getElementById('lieu').value.trim(),
    places: parseInt(document.getElementById('places').value, 10),
    description: document.getElementById('description').value.trim()
  };

  if (!ev.titre || !ev.date || !ev.lieu || !ev.description) {
    afficherMessage('Veuillez remplir tous les champs.', 'error');
    return;
  }
  const aujourdhui = new Date().toISOString().slice(0, 10);
  if (ev.date < aujourdhui) {
    afficherMessage("La date de l'événement ne peut pas être dans le passé.", 'error');
    return;
  }
  if (!(ev.places > 0)) {
    afficherMessage('Le nombre de places doit être supérieur à 0.', 'error');
    return;
  }

  const events = getEvents();
  events.push(ev);
  saveEvents(events);
  afficherMessage(`L'événement « ${ev.titre} » a été publié.`, 'success');
  this.reset();
  afficherEvenements();
});

afficherEvenements();
