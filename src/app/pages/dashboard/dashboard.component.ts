import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ApiService, DocumentDTO, ShoppingItemDTO, TaskDTO } from '../../core/services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  loading = true;
  recentDocs: DocumentDTO[] = [];
  openTasks: TaskDTO[] = [];
  shopping: ShoppingItemDTO[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loading = true;
    this.api.recentDocuments(5).subscribe({
      next: docs => (this.recentDocs = docs),
      error: () => (this.recentDocs = [])
    });

    this.api.dashboardTasks().subscribe({
      next: tasks => (this.openTasks = tasks),
      error: () => (this.openTasks = [])
    });

    this.api.currentShoppingItems().subscribe({
      next: items => (this.shopping = items),
      error: () => (this.shopping = [])
    });

    this.loading = false;
  }
}
