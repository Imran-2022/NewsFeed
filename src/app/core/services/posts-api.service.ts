import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { CreatePostRequest, Post } from '../../features/posts/models/post.model';

@Injectable({ providedIn: 'root' })
export class PostsApiService {
  private readonly apiUrl = 'http://127.0.0.1:3000/posts';

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Post[]> {
    return this.http.get<Post[]>(this.apiUrl).pipe(
      map(posts => posts.map(p => ({ ...p, id: Number(p.id) }))),
      catchError(this.handleError)
    );
  }

  create(payload: CreatePostRequest): Observable<Post> {
    const body = {
      ...payload,
      createdAt: new Date().toISOString(),
    };
    return this.http.post<Post>(this.apiUrl, body).pipe(
      map(p => ({ ...p, id: Number(p.id) })),
      catchError(this.handleError)
    );
  }

  private handleError(err: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Something went wrong.';
    if (err.error instanceof ErrorEvent) {
      errorMessage = `Client error: ${err.error.message}`;
    } else {
      errorMessage = `Server error: ${err.status} ${err.message}`;
    }
    console.error('[PostsApiService] Error:', errorMessage, err);
    return throwError(() => errorMessage);
  }
}
