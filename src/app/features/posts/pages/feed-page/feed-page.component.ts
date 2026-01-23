import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { Observable, Subject, interval, map, startWith, takeUntil } from 'rxjs';
import { FormControl } from '@angular/forms';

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
        <div class="search-row">
          <input
            placeholder="Search posts by username or content..."
            [formControl]="searchControl"
            class="search-input"
          />
        </div>
        <app-post-list [posts]="(filteredPosts$ | async) || []" />
      </div>
    </section>
  `,
})
export class FeedPageComponent implements OnInit, OnDestroy {
  liveTime$!: Observable<string>;
  filteredPosts$!: Observable<Post[]>;
  searchControl!: FormControl;

  private destroy$ = new Subject<void>();

  constructor(
    private readonly postsStore: PostsStoreService,
    private readonly fb: FormBuilder
  ) {
    this.searchControl = this.fb.nonNullable.control('');
  }

  ngOnInit(): void {
    // Live clock: update every second
    this.liveTime$ = interval(1000).pipe(
      map(() => new Date().toLocaleTimeString()),
      startWith(new Date().toLocaleTimeString()),
      takeUntil(this.destroy$)
    );

    // Search-as-you-type: filter posts based on searchControl value, reading from signal
    this.filteredPosts$ = this.searchControl.valueChanges.pipe(
      map((query: string) => this.postsStore.getAll()().filter((post: Post) =>
        post.username.toLowerCase().includes(query.toLowerCase()) ||
        post.content.toLowerCase().includes(query.toLowerCase())
      )),
      startWith(this.postsStore.getAll()()),
      takeUntil(this.destroy$)
    );
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onPostCreated(req: CreatePostRequest): void {
    this.postsStore.add(req);
  }
}
