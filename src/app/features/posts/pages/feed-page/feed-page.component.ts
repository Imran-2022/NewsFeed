import { Component, computed, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { Observable, Subject, interval, map, startWith, takeUntil } from 'rxjs';
import { FormControl } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';

import { CreatePostRequest, Post } from '../../models/post.model';
import { PostFormComponent } from '../../components/post-form/post-form.component';
import { PostListComponent } from '../../components/post-list/post-list.component';
import { PostsStoreService } from '../../services/posts-store.service';

@Component({
  selector: 'app-feed-page',
  standalone: true,
  imports: [CommonModule, PostFormComponent, PostListComponent, ReactiveFormsModule],
  styleUrl: './feed-page.component.scss',
  template: `
    <h2 class="page-title">News Feed <small class="live-time">{{ liveTime$ | async }}</small></h2>

    <section class="card">
      <div class="card__body">
        <app-post-form (postCreated)="onPostCreated($event)" />
      </div>
    </section>

    <div class="divider"></div>

    <section class="card">
      <div class="card__body">
        @if (postsStore.loading()) {
          <p class="status">Loading posts…</p>
        } @else if (postsStore.error()) {
          <p class="status error">Error: {{ postsStore.error() }}</p>
        } @else {
          <div class="search-row">
            <input
              placeholder="Search posts by username or content..."
              [formControl]="searchControl"
              class="search-input"
            />
          </div>
          <app-post-list [posts]="filteredPosts()" />
        }
      </div>
    </section>
  `,
})
export class FeedPageComponent implements OnInit, OnDestroy {
  liveTime$!: Observable<string>;
  readonly filteredPosts = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this.postsStore.getAll()().filter((post: Post) =>
      post.username.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query)
    );
  });
  searchControl!: FormControl;
  private searchQuery!: () => string;

  private destroy$ = new Subject<void>();

  constructor(
    public readonly postsStore: PostsStoreService,
    private readonly fb: FormBuilder,
  ) {
    this.searchControl = this.fb.nonNullable.control('');

    this.searchQuery = toSignal(
      this.searchControl.valueChanges.pipe(startWith('')),
      { initialValue: '' }
    );

    this.liveTime$ = interval(1000).pipe(
      map(() => new Date().toLocaleTimeString()),
      startWith(new Date().toLocaleTimeString()),
      takeUntil(this.destroy$)
    );
  }

  ngOnInit(): void {
    this.postsStore.loadPosts();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onPostCreated(req: CreatePostRequest): void {
    // Just add the post; stay on the feed page
    this.postsStore.add(req);
  }
}
