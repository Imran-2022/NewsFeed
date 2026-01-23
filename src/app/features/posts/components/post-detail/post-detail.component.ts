import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { take } from 'rxjs/operators';

import { Post } from '../../models/post.model';
import { PostsStoreService } from '../../services/posts-store.service';
import { PostsApiService, UpdatePostRequest } from '../../../../core/services/posts-api.service';
import { LoggerService } from '../../../../core/services/logger.service';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  styleUrl: './post-detail.component.scss',
  template: `
    <div class="post-detail">
      <div class="post-detail__header">
        <a routerLink="/feed" class="back-link">← Back to Feed</a>
      </div>
      @if (post; as p) {
        <article class="card">
          <div class="card__body">
            @if (!isEditing) {
              <div class="post-detail__meta">
                <strong>@{{ p.username }}</strong>
                <span class="post-detail__meta-id">User ID: {{ p.userId }}</span>
                <span class="post-detail__meta-date">{{ p.createdAt | date:'short' }}</span>
              </div>
              <div class="post-detail__content">
                <p>{{ p.content }}</p>
              </div>
              @if (p.imageUrl) {
                <div class="post-detail__image">
                  <img [src]="p.imageUrl" alt="Post image" />
                </div>
              }
              <div class="post-detail__actions">
                <button class="btn btn-secondary" (click)="startEdit()">Edit</button>
                <button class="btn btn-danger" (click)="deletePost()">Delete</button>
              </div>
            } @else {
              <form class="form" [formGroup]="editForm" (ngSubmit)="saveEdit()">
                <div class="field">
                  <label class="label" for="username">Username</label>
                  <input id="username" class="control" type="text" formControlName="username" />
                </div>
                <div class="field">
                  <label class="label" for="content">Content</label>
                  <textarea id="content" class="control" formControlName="content" rows="4"></textarea>
                </div>
                <div class="field">
                  <label class="label" for="imageUrl">Image URL (optional)</label>
                  <input id="imageUrl" class="control" type="text" formControlName="imageUrl" />
                </div>
                <div class="post-detail__actions">
                  <button class="btn btn-primary" type="submit" [disabled]="editForm.invalid || postsStore.loading()">Save</button>
                  <button class="btn btn-secondary" type="button" (click)="cancelEdit()">Cancel</button>
                </div>
              </form>
            }
          </div>
        </article>
      } @else {
        <p class="not-found">Post not found.</p>
      }
    </div>
  `,
})
export class PostDetailComponent implements OnInit {
  post: Post | undefined;
  isEditing = false;
  editForm!: FormGroup;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    public readonly postsStore: PostsStoreService,
    private readonly fb: FormBuilder,
    private readonly postsApi: PostsApiService,
    private readonly logger: LoggerService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.logger.info('PostDetailComponent initialized', { id, instanceId: this.logger.getInstanceId() });
    if (!id) {
      this.router.navigate(['/feed']);
      return;
    }

    // Try local store first
    this.post = this.postsStore.getAll()().find(p => p.id === id);
    if (this.post) {
      this.logger.info('Post loaded (from store)', this.post);
      this.initEditForm();
      return;
    }

    // Fallback to API for direct URL refresh
    this.postsApi.getById(id).pipe(take(1)).subscribe({
      next: (p) => {
        this.post = p;
        this.logger.info('Post loaded (from API)', this.post);
        this.initEditForm();
      },
      error: (err: any) => {
        this.logger.warn('Post not found (API), redirecting to feed', { id, err });
        this.router.navigate(['/feed']);
      },
    });
  }

  private initEditForm(): void {
    this.editForm = this.fb.group({
      username: [this.post!.username, Validators.required],
      content: [this.post!.content, Validators.required],
      imageUrl: [this.post!.imageUrl || ''],
    });
  }

  startEdit(): void {
    this.isEditing = true;
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.initEditForm();
  }

  async saveEdit(): Promise<void> {
    if (this.editForm.invalid || !this.post) return;
    const payload: UpdatePostRequest = {
      username: this.editForm.value.username?.trim(),
      content: this.editForm.value.content?.trim(),
      imageUrl: this.editForm.value.imageUrl?.trim() || undefined,
    };
    try {
      const updated = await this.postsStore.update(this.post.id, payload);
      this.post = updated;
      this.isEditing = false;
    } catch (err) {
      console.error('[PostDetailComponent] Update failed:', err);
      alert('Failed to update post. See console for details.');
    }
  }

  async deletePost(): Promise<void> {
    if (!this.post) return;
    console.log('[PostDetailComponent] Delete button clicked for post ID:', this.post.id);
    if (confirm('Are you sure you want to delete this post?')) {
      try {
        await this.postsStore.delete(this.post.id);
        console.log('[PostDetailComponent] Delete completed, redirecting to /feed');
        this.router.navigate(['/feed']);
      } catch (err) {
        console.error('[PostDetailComponent] Delete failed:', err);
        alert('Failed to delete post. See console for details.');
      }
    }
  }
}
