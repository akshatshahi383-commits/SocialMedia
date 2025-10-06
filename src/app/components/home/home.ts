import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../auth.service'; // Adjust path as needed
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  standalone: false
})
export class Home implements OnInit {
  newPost: string = '';
  posts: { username: string, content: string, timestamp: Date }[] = [];

  constructor(private AuthService: AuthService, private router: Router) {}

  ngOnInit() {
    // Check if user is authenticated; redirect to login if not
    if (!this.AuthService.isAuthenticated()) {
      this.router.navigate(['/login']);
    }
  }

  addPost() {
    if (this.newPost.trim()) {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      this.posts.unshift({
        username: user.username,
        content: this.newPost,
        timestamp: new Date()
      });
      this.newPost = '';
    }
  }

  logout() {
    this.AuthService.logout();
    this.router.navigate(['/login']);
  }
}