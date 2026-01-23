import { Routes } from '@angular/router';
import { FeedPageComponent } from './features/posts/pages/feed-page/feed-page.component';
import { PostDetailComponent } from './features/posts/components/post-detail/post-detail.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'feed' },
  { path: 'feed', component: FeedPageComponent },
  { path: 'posts/:id', component: PostDetailComponent },
];
