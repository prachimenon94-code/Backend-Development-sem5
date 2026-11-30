# Experiment 15: Django To-Do Application (Task Tracker)

Full CRUD To-Do web application built with Django and SQLite, featuring Django Admin customization, reusable template inheritance (`base.html`, `header.html`, `footer.html`), and namespaced static assets (`css/style.css`, `js/app.js`, `images/logo.png`).

## Setup & Run

```bash
python -m venv venv
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser   # optional, for /admin/
python manage.py test
python manage.py runserver
```

## Key Design Notes

### `admin.py` vs `apps.py`
- **`admin.py`** registers models with Django Admin (`@admin.register(Task)`) and customizes list display, filters, search fields, and inline editing (`TaskAdmin`).
- **`apps.py`** defines app-level metadata and configuration (`TodoConfig`, `name`, `verbose_name`, and optional startup hooks in `ready()`), and is referenced in `INSTALLED_APPS`.

### `{% extends %}` vs `{% include %}`
- **`{% extends 'todo/base.html' %}`** implements template inheritance: child pages (`task_list.html`, `add_task.html`) inherit the full HTML skeleton and override `{% block %}` regions (`title`, `extra_css`, `content`, `extra_js`).
- **`{% include 'todo/header.html' %}`** inserts a reusable partial HTML fragment (header or footer) into the parent layout without defining block inheritance.
