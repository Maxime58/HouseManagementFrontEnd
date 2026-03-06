import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService, DocumentDTO } from '../../core/services/api.service';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './documents.component.html',
  styleUrl: './documents.component.scss'
})
export class DocumentsComponent implements OnInit {
  documents: DocumentDTO[] = [];
  file?: File;
  title = '';
  category = 'FACTUUR';
  expiryDate = '';
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.listDocuments().subscribe({
      next: docs => (this.documents = docs),
      error: () => (this.documents = [])
    });
  }

  onFileChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.file = target.files?.[0];
  }

  upload(): void {
    this.error = '';
    if (!this.file || !this.title) {
      this.error = 'Please select a file and title.';
      return;
    }
    this.api.uploadDocument(this.file, {
      title: this.title,
      category: this.category,
      expiryDate: this.expiryDate || null
    }).subscribe({
      next: () => {
        this.title = '';
        this.expiryDate = '';
        this.file = undefined;
        this.load();
      },
      error: (err) => {
        this.error = err?.error?.message || 'Upload failed.';
      }
    });
  }


  download(doc: DocumentDTO): void {
    this.api.downloadDocument(doc.id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = doc.title || 'document';
        a.click();
        window.URL.revokeObjectURL(url);
      }
    });
  }

  delete(doc: DocumentDTO): void {
    if (!confirm("Confirmer la suppression ?")) return;
    this.api.deleteDocument(doc.id).subscribe({
      next: () => this.load()
    });
  }
}
