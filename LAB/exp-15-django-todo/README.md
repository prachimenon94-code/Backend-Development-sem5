# Experiment 15 — Django To-Do Application

A Django and SQLite To-Do application demonstrating project structure, MVT architecture, ORM-based CRUD operations, migrations, the Django admin panel, static files, and reusable templates with `extends` and `include`.

## Run

```bash
python -m venv venv
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Open `http://127.0.0.1:8000/`. The admin panel is available at `/admin/`; create an administrator with `python manage.py createsuperuser`.

## Features

- Create, read, complete/uncomplete, and delete tasks.
- SQLite persistence through the Django ORM and migrations.
- Admin registration for managing tasks.
- Static CSS served through Django's `{% static %}` tag.
- Reusable templates using `{% extends %}` and `{% include %}`.

## Structure

```text
exp-15-django-todo/
├── manage.py
├── requirements.txt
├── todo_project/          # Django project configuration
├── todo/                  # Model, views, URLs, admin and templates
└── static/todo/           # CSS static file
```

## Useful commands

```bash
python manage.py check
python manage.py makemigrations todo
python manage.py migrate
python manage.py shell
python manage.py runserver 8080
```

