import { Injectable, signal } from '@angular/core';
import { take } from 'rxjs/operators';

import { CreatePostRequest, Post } from '../models/post.model';
import { PostsApiService, UpdatePostRequest } from '../../../core/services/posts-api.service';

@Injectable({ providedIn: 'root' })
export class PostsStoreService {
  private posts = signal<Post[]>([]);
  loading = signal(false);
  error = signal<unknown | null>(null);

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
        // Prepend and sort by createdAt descending
        const updated = [newPost, ...this.posts()].sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        this.posts.set(updated);
        this.loading.set(false);
      },
      error: (err: any) => {
        this.error.set(err);
        this.loading.set(false);
      },
    });
  }

  update(id: string, payload: UpdatePostRequest): Promise<Post> {
    this.loading.set(true);
    this.error.set(null);
    return new Promise((resolve, reject) => {
      this.postsApi.update(id, payload).pipe(take(1)).subscribe({
        next: (updatedPost: Post) => {
          this.posts.set(this.posts().map(p => (p.id === id ? updatedPost : p)));
          this.loading.set(false);
          resolve(updatedPost);
        },
        error: (err: any) => {
          console.error('[PostsStoreService] Update error:', err);
          this.error.set(err);
          this.loading.set(false);
          reject(err);
        },
      });
    });
  }

  delete(id: string): Promise<void> {
    this.loading.set(true);
    this.error.set(null);
    console.log('[PostsStoreService] Deleting post:', id);
    return new Promise((resolve, reject) => {
      this.postsApi.delete(id).pipe(take(1)).subscribe({
        next: () => {
          console.log('[PostsStoreService] Delete success, removing from signal');
          this.posts.set(this.posts().filter(p => p.id !== id));
          this.loading.set(false);
          resolve();
        },
        error: (err: any) => {
          console.error('[PostsStoreService] Delete error:', err);
          // If server says not found, treat as already deleted.
          if (err?.status === 404) {
            this.posts.set(this.posts().filter(p => p.id !== id));
            this.loading.set(false);
            resolve();
            return;
          }
          this.error.set(err);
          this.loading.set(false);
          reject(err);
        },
      });
    });
  }
}
