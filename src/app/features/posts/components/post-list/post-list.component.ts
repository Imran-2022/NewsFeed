import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Post } from '../../models/post.model';
import { PostCardComponent } from '../post-card/post-card.component';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule, PostCardComponent],
  styleUrl: './post-list.component.scss',
  template: `
    <section class="feed">
      <div class="feed-header">
        <h3 class="feed-title">Feed</h3>
        <div class="hint">{{ posts.length }} posts</div>
      </div>

      <p class="empty" *ngIf="posts.length === 0">
        No posts yet. Create your first post above.
      </p>

      <div *ngFor="let p of posts">
        <app-post-card [post]="p" />
      </div>
    </section>
  `,
})
export class PostListComponent {
  @Input() posts: Post[] = [];
}
