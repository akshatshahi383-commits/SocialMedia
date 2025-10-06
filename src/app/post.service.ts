import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private posts: { username: string; content: string; timestamp: Date }[] = [];

  addPost(post: { username: string; content: string; timestamp: Date }) {
    this.posts.unshift(post);
  }

  getPosts(): { username: string; content: string; timestamp: Date }[] {
    return this.posts;
  }

  getUserPosts(username: string): { username: string; content: string; timestamp: Date }[] {
    return this.posts.filter(post => post.username === username);
  }
}