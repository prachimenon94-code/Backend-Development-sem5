from django.shortcuts import get_object_or_404, redirect, render
from .models import Task


def task_list(request):
    return render(request, "todo/task_list.html", {"tasks": Task.objects.all()})


def add_task(request):
    if request.method == "POST":
        title = request.POST.get("title", "").strip()
        if title:
            Task.objects.create(title=title)
        return redirect("task_list")
    return render(request, "todo/add_task.html")


def toggle_task(request, task_id):
    task = get_object_or_404(Task, id=task_id)
    task.completed = not task.completed
    task.save(update_fields=["completed"])
    return redirect("task_list")


def delete_task(request, task_id):
    task = get_object_or_404(Task, id=task_id)
    task.delete()
    return redirect("task_list")

