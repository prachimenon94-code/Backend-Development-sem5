from django.test import TestCase
from django.urls import reverse

from .models import Task


class TaskViewTests(TestCase):
    def test_empty_task_list(self):
        response = self.client.get(reverse('task_list'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'No tasks yet')

    def test_create_toggle_and_delete_task(self):
        self.client.post(reverse('add_task'), {'title': 'Study Django MVT'})
        task = Task.objects.get(title='Study Django MVT')
        self.assertFalse(task.completed)

        self.client.post(reverse('toggle_task', args=[task.id]))
        task.refresh_from_db()
        self.assertTrue(task.completed)

        self.client.post(reverse('delete_task', args=[task.id]))
        self.assertEqual(Task.objects.count(), 0)
