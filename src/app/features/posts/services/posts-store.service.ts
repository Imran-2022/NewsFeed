import { Injectable, signal } from '@angular/core';
import { take } from 'rxjs/operators';

import { CreatePostRequest, Post } from '../models/post.model';
import { PostsApiService } from '../../../core/services/posts-api.service';

@Injectable({ providedIn: 'root' })
export class PostsStoreService {
  private posts = signal<Post[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private readonly postsApi: PostsApiService) {}

  getAll() {
    return this.posts.asReadonly();
  }

  loadPosts(): void {
    this.loading.set(true);
    this.error.set(null);
    this.postsApi.getAll().pipe(take(1)).subscribe({
      next: (data: Post[]) => {
        this.posts.set(data);
        this.loading.set(false);
      },
      error: (err: any) => {
        this.error.set(err);
        this.loading.set(false);
      },
    });
  }

  add(req: CreatePostRequest): void {
    this.loading.set(true);
    this.error.set(null);
    this.postsApi.create(req).pipe(take(1)).subscribe({
      next: (newPost: Post) => {
        this.posts.set([newPost, ...this.posts()]);
        this.loading.set(false);
      },
      error: (err: any) => {
        this.error.set(err);
        this.loading.set(false);
      },
    });
  }
}
