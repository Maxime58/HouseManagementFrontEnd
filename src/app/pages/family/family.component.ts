import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService, FamilyDTO, FamilyMemberDTO } from '../../core/services/api.service';

@Component({
  selector: 'app-family',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './family.component.html',
  styleUrl: './family.component.scss'
})
export class FamilyComponent implements OnInit {
  family?: FamilyDTO;
  members: FamilyMemberDTO[] = [];
  name = '';
  inviteCode = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.api.getMyFamily().subscribe({
      next: family => {
        this.family = family;
        this.loadMembers();
      },
      error: () => {
        this.family = undefined;
      }
    });
  }

  loadMembers(): void {
    this.api.getFamilyMembers().subscribe({
      next: members => (this.members = members),
      error: () => (this.members = [])
    });
  }

  createFamily(): void {
    if (!this.name) return;
    this.api.createFamily(this.name).subscribe({
      next: family => {
        this.family = family;
        this.name = '';
        this.loadMembers();
      }
    });
  }

  joinFamily(): void {
    if (!this.inviteCode) return;
    this.api.joinFamily(this.inviteCode).subscribe({
      next: family => {
        this.family = family;
        this.inviteCode = '';
        this.loadMembers();
      }
    });
  }
}
