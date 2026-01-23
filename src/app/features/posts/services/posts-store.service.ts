import { Injectable, signal } from '@angular/core';

import { CreatePostRequest, Post } from '../models/post.model';

@Injectable({ providedIn: 'root' })
export class PostsStoreService {
  private posts = signal<Post[]>([]);
  private nextId = 1;

  getAll() {
    return this.posts.asReadonly();
  }

  add(req: CreatePostRequest): void {
    const post: Post = {
      id: this.nextId++,
      userId: req.userId,
      username: req.username,
      content: req.content,
      imageUrl: req.imageUrl,
      createdAt: new Date(),
    };

    this.posts.set([post, ...this.posts()]);
  }
}
