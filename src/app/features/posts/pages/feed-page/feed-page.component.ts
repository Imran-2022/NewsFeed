import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CreatePostRequest, Post } from '../../models/post.model';
import { PostFormComponent } from '../../components/post-form/post-form.component';
import { PostListComponent } from '../../components/post-list/post-list.component';
import { PostsStoreService } from '../../services/posts-store.service';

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
  constructor(private readonly postsStore: PostsStoreService) {}

  get posts(): Post[] {
    return this.postsStore.getAll();
  }

  onPostCreated(req: CreatePostRequest): void {
    this.postsStore.add(req);
  }
}
