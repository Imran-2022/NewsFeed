import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Post } from '../../models/post.model';

@Component({
  selector: 'app-post-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  styleUrl: './post-card.component.scss',
  template: `
    <article class="card">
      <div class="card__body">
        <header class="post-card__header">
          <div class="post-card__user">
            <div class="post-card__name">{{ post.username }}</div>
            <div class="post-card__meta">User #{{ post.userId }}</div>
          </div>

          <div class="post-card__meta">{{ post.createdAt | date: 'short' }}</div>
        </header>

        <p class="post-card__content">{{ post.content }}</p>

        <img
          *ngIf="post.imageUrl"
          class="post-card__image"
          [src]="post.imageUrl"
          alt="post image"
          loading="lazy"
        />

        <footer class="post-card__footer">
          <a [routerLink]="['/posts', post.id]" class="post-card__link">View Details</a>
        </footer>
      </div>
    </article>
  `,
})
export class PostCardComponent {
  @Input({ required: true }) post!: Post;
}
