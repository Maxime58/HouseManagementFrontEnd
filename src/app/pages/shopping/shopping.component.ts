import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService, ShoppingItemDTO } from '../../core/services/api.service';
import { WebSocketService } from '../../core/services/websocket.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-shopping',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './shopping.component.html',
  styleUrl: './shopping.component.scss'
})
export class ShoppingComponent implements OnInit {
  loading = false;
  error = '';

  items: ShoppingItemDTO[] = [];
  name = '';
  category = 'ETEN';

  constructor(private api: ApiService, private ws: WebSocketService, private auth: AuthService) {}

  ngOnInit(): void {
    this.load();
    const familyId = this.auth.getFamilyId();
    if (familyId) {
      this.ws.subscribeShopping(familyId);
      this.ws.shoppingUpdates$.subscribe(() => this.load());
    }
  }

  load(): void {
    this.loading = true;
    this.error = '';
    this.api.listShoppingItems().subscribe({
      next: items => {
        this.items = items;
        this.loading = false;
      },
      error: (err) => {
        this.items = [];
        this.loading = false;
        this.error = err?.error?.message || 'Erreur de chargement.';
      }
    });
  }

  add(): void {
    if (!this.name) return;
    this.loading = true;
    this.error = '';
    this.api.addShoppingItem({ name: this.name, category: this.category }).subscribe({
      next: () => {
        this.name = '';
        this.load();
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Ajout impossible.';
      }
    });
  }

  toggle(item: ShoppingItemDTO): void {
    this.loading = true;
    this.error = '';
    this.api.toggleShoppingItem(item.id).subscribe({
      next: () => this.load(),
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Mise à jour impossible.';
      }
    });
  }

  remove(item: ShoppingItemDTO): void {
    if (!confirm("Confirmer la suppression ?")) return;
    this.loading = true;
    this.error = '';
    this.api.deleteShoppingItem(item.id).subscribe({
      next: () => this.load(),
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Suppression impossible.';
      }
    });
  }
}
