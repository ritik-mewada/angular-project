import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, User, Post } from '../../services/api.service';

@Component({
  selector: 'app-api-data',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './api-data.html',
  styleUrls: ['./api-data.scss'],
})
export class ApiData implements OnInit {
  users: User[] = [];
  selectedUserId: number | null = null;
  userPosts: Post[] = [];
  loading = false;
  error: string | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.error = null;

    this.apiService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load users. Please try again.';
        this.loading = false;
      },
    });
  }

  loadUserPosts(userId: number): void {
    this.selectedUserId = userId;
    this.loading = true;
    this.error = null;

    this.apiService.getUserPosts(userId).subscribe({
      next: (data) => {
        this.userPosts = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load user posts. Please try again.';
        this.loading = false;
      },
    });
  }

  getSelectedUserName(): string {
    if (!this.selectedUserId) return '';
    const user = this.users.find((u) => u.id === this.selectedUserId);
    return user ? user.name : '';
  }
}
