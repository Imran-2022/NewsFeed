import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { Post } from '../../models/post.model';
import { PostsStoreService } from '../../services/posts-store.service';
import { LoggerService } from '../../../../core/services/logger.service';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  styleUrl: './post-detail.component.scss',
  template: `
    <div class="post-detail">
      <div class="post-detail__header">
        <a routerLink="/feed" class="back-link">← Back to Feed</a>
      </div>
      @if (post; as p) {
        <article class="card">
          <div class="card__body">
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

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly postsStore: PostsStoreService,
    private readonly logger: LoggerService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.logger.info('PostDetailComponent initialized', { id, instanceId: this.logger.getInstanceId() });
    this.post = this.postsStore.getAll()().find(p => p.id === id);
    if (!this.post) {
      this.logger.warn('Post not found, redirecting to feed', { id });
      this.router.navigate(['/feed']);
    } else {
      this.logger.info('Post loaded', this.post);
    }
  }
}
