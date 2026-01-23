import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { CreatePostRequest, Post } from '../../features/posts/models/post.model';

export interface UpdatePostRequest {
  username?: string;
  content?: string;
  imageUrl?: string;
}

@Injectable({ providedIn: 'root' })
export class PostsApiService {
  private readonly apiUrl = 'http://127.0.0.1:3000/posts';

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Post[]> {
    return this.http.get<Post[]>(this.apiUrl).pipe(
      map(posts => posts
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      ),
      catchError(this.handleError)
    );
  }

  getById(id: string): Observable<Post> {
    return this.http.get<Post>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  create(payload: CreatePostRequest): Observable<Post> {
    const id = `${Date.now()}`;
    const body = {
      id,
      ...payload,
      userId: Date.now(), // Simple unique userId based on timestamp
      createdAt: new Date().toISOString(),
    };
    return this.http.post<Post>(this.apiUrl, body).pipe(
      catchError(this.handleError)
    );
  }

  update(id: string, payload: UpdatePostRequest): Observable<Post> {
    return this.http.patch<Post>(`${this.apiUrl}/${id}`, payload).pipe(
      catchError(this.handleError)
    );
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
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
    return throwError(() => err);
  }
}
