import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CreatePostRequest, Post } from '../../models/post.model';
import { PostFormComponent } from '../../components/post-form/post-form.component';
import { PostListComponent } from '../../components/post-list/post-list.component';

@Component({
  selector: 'app-feed-page',
  standalone: true,
  imports: [CommonModule, PostFormComponent, PostListComponent],
  styleUrl: './feed-page.component.scss',
  template: `
    <h2 class="page-title">News Feed</h2>

    <section class="card">
      <div class="card__body">
        <app-post-form (postCreated)="onPostCreated($event)" />
      </div>
    </section>

    <div class="divider"></div>

    <section class="card">
      <div class="card__body">
        <app-post-list [posts]="posts" />
      </div>
    </section>
  `,
})
export class FeedPageComponent {
  posts: Post[] = [];
  private nextId = 1;

  onPostCreated(req: CreatePostRequest): void {
    const post: Post = {
      id: this.nextId++,
      userId: req.userId,
      username: req.username,
      content: req.content,
      imageUrl: req.imageUrl,
      createdAt: new Date(),
    };

    this.posts = [post, ...this.posts];
  }
}
