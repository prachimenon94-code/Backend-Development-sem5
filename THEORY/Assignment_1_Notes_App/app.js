const STORAGE_KEY = 'notes';
const THEME_KEY = 'notes_app_theme';

const noteForm = document.getElementById('noteForm');
const noteInput = document.getElementById('noteInput');
const categorySelect = document.getElementById('categorySelect');
const searchInput = document.getElementById('searchInput');
const filterCategory = document.getElementById('filterCategory');
const notesList = document.getElementById('notesList');
const statsBar = document.getElementById('statsBar');
const formMessage = document.getElementById('formMessage');
const themeToggle = document.getElementById('themeToggle');
const exportBtn = document.getElementById('exportBtn');
const importInput = document.getElementById('importInput');

function getNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function addNote(text, category) {
  const trimmed = text.trim();
  if (!trimmed) {
    formMessage.textContent = 'Note text cannot be empty.';
    return;
  }

  const notes = getNotes();
  notes.unshift({
    id: Date.now(),
    text: trimmed,
    category: category || 'General',
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: null
  });
  saveNotes(notes);
  formMessage.textContent = 'Note saved to localStorage.';
  renderNotes();
}

function updateNote(id, newText) {
  const trimmed = newText.trim();
  if (!trimmed) return;

  const notes = getNotes().map((note) =>
    note.id === id
      ? { ...note, text: trimmed, updatedAt: new Date().toISOString() }
      : note
  );
  saveNotes(notes);
  renderNotes();
}

function toggleNote(id) {
  const notes = getNotes().map((note) =>
    note.id === id
      ? { ...note, completed: !note.completed, updatedAt: new Date().toISOString() }
      : note
  );
  saveNotes(notes);
  renderNotes();
}

function deleteNote(id) {
  const notes = getNotes().filter((note) => note.id !== id);
  saveNotes(notes);
  renderNotes();
}

function formatDate(isoString) {
  if (!isoString) return 'Never';
  return new Date(isoString).toLocaleString();
}

function renderNotes() {
  const allNotes = getNotes();
  const query = searchInput.value.trim().toLowerCase();
  const selectedCategory = filterCategory.value;

  const filtered = allNotes.filter((note) => {
    const matchesSearch = note.text.toLowerCase().includes(query);
    const matchesCategory = selectedCategory === 'ALL' || note.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const completedCount = allNotes.filter((n) => n.completed).length;
  statsBar.textContent = `Showing ${filtered.length} of ${allNotes.length} notes (${completedCount} completed)`;
  notesList.replaceChildren();

  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'card';
    empty.textContent = allNotes.length === 0
      ? 'No notes yet. Add your first note above!'
      : 'No notes match your search or category filter.';
    notesList.appendChild(empty);
    return;
  }

  filtered.forEach((note) => {
    const card = document.createElement('article');
    card.className = 'note-card';
    card.dataset.id = note.id;

    const top = document.createElement('div');
    top.className = 'note-top';

    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = note.category || 'General';

    const meta = document.createElement('span');
    meta.className = 'note-meta';
    meta.textContent = `Created: ${formatDate(note.createdAt)}${note.updatedAt ? ` | Updated: ${formatDate(note.updatedAt)}` : ''}`;

    top.append(badge, meta);

    const textEl = document.createElement('p');
    textEl.className = `note-text${note.completed ? ' completed' : ''}`;
    textEl.textContent = note.text;

    const actions = document.createElement('div');
    actions.className = 'note-actions';

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'btn success';
    toggleBtn.textContent = note.completed ? 'Mark Incomplete' : 'Mark Complete';
    toggleBtn.addEventListener('click', () => toggleNote(note.id));

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'btn secondary';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => {
      const updated = window.prompt('Edit note:', note.text);
      if (updated !== null) updateNote(note.id, updated);
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn danger';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => deleteNote(note.id));

    actions.append(toggleBtn, editBtn, delBtn);
    card.append(top, textEl, actions);
    notesList.appendChild(card);
  });
}

noteForm.addEventListener('submit', (e) => {
  e.preventDefault();
  addNote(noteInput.value, categorySelect.value);
  noteInput.value = '';
  noteInput.focus();
});

searchInput.addEventListener('input', renderNotes);
filterCategory.addEventListener('change', renderNotes);

exportBtn.addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(getNotes(), null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'notes-backup.json';
  link.click();
  URL.revokeObjectURL(url);
});

importInput.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    if (!Array.isArray(parsed)) throw new Error('Expected JSON array of notes');
    saveNotes(parsed);
    formMessage.textContent = `Imported ${parsed.length} notes.`;
    renderNotes();
  } catch (err) {
    formMessage.textContent = `Import failed: ${err.message}`;
  } finally {
    importInput.value = '';
  }
});

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark', isDark);
  themeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
}

themeToggle.addEventListener('click', () => {
  const next = document.body.classList.contains('dark') ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});

applyTheme(localStorage.getItem(THEME_KEY) || 'light');
renderNotes();
