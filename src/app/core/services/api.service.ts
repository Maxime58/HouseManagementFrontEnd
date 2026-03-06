import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface FamilyDTO {
  id: string;
  name: string;
  inviteCode: string;
  adminId: string;
  memberCount: number;
}

export interface FamilyMemberDTO {
  userId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: string;
  joinedAt: string;
}

export interface DocumentDTO {
  id: string;
  title: string;
  filePath: string;
  category: string;
  expiryDate?: string | null;
  uploadedAt: string;
  expiringSoon: boolean;
}

export interface ShoppingItemDTO {
  id: string;
  name: string;
  category: string;
  checked: boolean;
  addedAt: string;
}

export interface TaskDTO {
  id: string;
  title: string;
  description?: string | null;
  status: string;
  dueDate?: string | null;
  overdue: boolean;
  priority?: string | null;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly baseUrl = '';

  constructor(private http: HttpClient, private auth: AuthService) {}

  private authHeaders(): HttpHeaders {
    const token = this.auth.getToken();
    return new HttpHeaders({ Authorization: token ? `Bearer ${token}` : '' });
  }

  createFamily(name: string): Observable<FamilyDTO> {
    return this.http.post<FamilyDTO>(`${this.baseUrl}/api/families`, { name }, { headers: this.authHeaders() });
  }

  joinFamily(inviteCode: string): Observable<FamilyDTO> {
    return this.http.post<FamilyDTO>(`${this.baseUrl}/api/families/join/${inviteCode}`, {}, { headers: this.authHeaders() });
  }

  getMyFamily(): Observable<FamilyDTO> {
    return this.http.get<FamilyDTO>(`${this.baseUrl}/api/families/me`, { headers: this.authHeaders() });
  }

  getFamilyMembers(): Observable<FamilyMemberDTO[]> {
    return this.http.get<FamilyMemberDTO[]>(`${this.baseUrl}/api/families/members`, { headers: this.authHeaders() });
  }

  listDocuments(): Observable<DocumentDTO[]> {
    return this.http.get<DocumentDTO[]>(`${this.baseUrl}/api/documents`, { headers: this.authHeaders() });
  }

  recentDocuments(limit = 5): Observable<DocumentDTO[]> {
    return this.http.get<DocumentDTO[]>(`${this.baseUrl}/api/documents/recent?limit=${limit}`, { headers: this.authHeaders() });
  }

  uploadDocument(file: File, metadata: { title: string; category: string; expiryDate?: string | null }): Observable<DocumentDTO> {
    const form = new FormData();
    form.append('file', file);
    form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
    return this.http.post<DocumentDTO>(`${this.baseUrl}/api/documents`, form, { headers: this.authHeaders() });
  }


  downloadDocument(id: string): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/api/documents/${id}/download`, {
      headers: this.authHeaders(),
      responseType: 'blob'
    });
  }

  deleteDocument(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/api/documents/${id}`, { headers: this.authHeaders() });
  }

  listShoppingItems(): Observable<ShoppingItemDTO[]> {
    return this.http.get<ShoppingItemDTO[]>(`${this.baseUrl}/api/shopping-items`, { headers: this.authHeaders() });
  }

  currentShoppingItems(): Observable<ShoppingItemDTO[]> {
    return this.http.get<ShoppingItemDTO[]>(`${this.baseUrl}/api/shopping-items/current`, { headers: this.authHeaders() });
  }

  addShoppingItem(payload: { name: string; category: string }): Observable<ShoppingItemDTO> {
    return this.http.post<ShoppingItemDTO>(`${this.baseUrl}/api/shopping-items`, payload, { headers: this.authHeaders() });
  }

  toggleShoppingItem(id: string): Observable<ShoppingItemDTO> {
    return this.http.patch<ShoppingItemDTO>(`${this.baseUrl}/api/shopping-items/${id}/toggle`, {}, { headers: this.authHeaders() });
  }

  deleteShoppingItem(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/api/shopping-items/${id}`, { headers: this.authHeaders() });
  }

  listTasks(): Observable<TaskDTO[]> {
    return this.http.get<TaskDTO[]>(`${this.baseUrl}/api/tasks`, { headers: this.authHeaders() });
  }

  listMyTasks(): Observable<TaskDTO[]> {
    return this.http.get<TaskDTO[]>(`${this.baseUrl}/api/tasks?assignedTo=me`, { headers: this.authHeaders() });
  }

  createTask(payload: { title: string; description?: string; assignedTo?: string; dueDate?: string }): Observable<TaskDTO> {
    return this.http.post<TaskDTO>(`${this.baseUrl}/api/tasks`, payload, { headers: this.authHeaders() });
  }

  updateTaskStatus(id: string, status: string): Observable<TaskDTO> {
    return this.http.patch<TaskDTO>(`${this.baseUrl}/api/tasks/${id}/status`, { status }, { headers: this.authHeaders() });
  }

  assignTask(id: string, userId: string): Observable<TaskDTO> {
    return this.http.patch<TaskDTO>(`${this.baseUrl}/api/tasks/${id}/assign`, { userId }, { headers: this.authHeaders() });
  }

  deleteTask(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/api/tasks/${id}`, { headers: this.authHeaders() });
  }

  dashboardTasks(): Observable<TaskDTO[]> {
    return this.http.get<TaskDTO[]>(`${this.baseUrl}/api/tasks/dashboard`, { headers: this.authHeaders() });
  }
}
