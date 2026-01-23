import { Routes } from '@angular/router';
import { FeedPageComponent } from './features/posts/pages/feed-page/feed-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'feed' },
  { path: 'feed', component: FeedPageComponent },
];
