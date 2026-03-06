import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService, TaskDTO } from '../../core/services/api.service';
import { WebSocketService } from '../../core/services/websocket.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.scss'
})
export class TasksComponent implements OnInit {
  loading = false;
  error = '';

  tasks: TaskDTO[] = [];
  title = '';
  description = '';
  status = 'TODO';

  constructor(private api: ApiService, private ws: WebSocketService, private auth: AuthService) {}

  ngOnInit(): void {
    this.load();
    const familyId = this.auth.getFamilyId();
    if (familyId) {
      this.ws.subscribeTasks(familyId);
      this.ws.tasksUpdates$.subscribe(() => this.load());
    }
  }

  load(): void {
    this.loading = true;
    this.error = '';
    this.api.listTasks().subscribe({
      next: tasks => {
        this.tasks = tasks;
        this.loading = false;
      },
      error: (err) => {
        this.tasks = [];
        this.loading = false;
        this.error = err?.error?.message || 'Erreur de chargement.';
      }
    });
  }

  create(): void {
    if (!this.title) return;
    this.loading = true;
    this.error = '';
    this.api.createTask({ title: this.title, description: this.description }).subscribe({
      next: () => {
        this.title = '';
        this.description = '';
        this.load();
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Création impossible.';
      }
    });
  }

  updateStatus(task: TaskDTO, status: string): void {
    this.loading = true;
    this.error = '';
    this.api.updateTaskStatus(task.id, status).subscribe({
      next: () => this.load(),
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Mise à jour impossible.';
      }
    });
  }

  remove(task: TaskDTO): void {
    if (!confirm("Confirmer la suppression ?")) return;
    this.loading = true;
    this.error = '';
    this.api.deleteTask(task.id).subscribe({
      next: () => this.load(),
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Suppression impossible.';
      }
    });
  }
}
