import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../auth.service'; // Adjust path as needed

@Component({
  selector: 'app-profile',
  templateUrl: './profile.html',
  standalone: false
})
export class Profile implements OnInit {
  username: string = '';
  email: string = '';
  userPosts: { username: string, content: string, timestamp: Date }[] = [];

  constructor(private router: Router, private authService: AuthService) {}

  ngOnInit() {
    // Check if user is authenticated; redirect to login if not
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
    }
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.username = user.username || 'Anonymous';
    this.email = user.email || 'No email';
    // Simulate fetching user posts (replace with real API call)
    this.userPosts = [
      { username: this.username, content: 'My first post!', timestamp: new Date() }
    ];
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}