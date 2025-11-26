import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Comment } from '../models/interface';
import { Post } from '../models/interface';
import { user } from '../models/interface';

@Injectable({ providedIn: 'root' })
export class DataService {
  private httpClinet = inject(HttpClient);
  private url = 'https://jsonplaceholder.typicode.com/comments';

  getAllComments(): Observable<Comment[]> {
    return this.httpClinet.get<Comment[]>(this.url);
  }

  private apiurl = 'https://jsonplaceholder.typicode.com/posts';

  getAll(): Observable<Post[]> {
    return this.httpClinet.get<Post[]>(this.apiurl);
  }

  getPostId(id: number): Observable<Post> {
    return this.httpClinet.get<Post>(`${this.apiurl}/${id}`);
  }
  private userapi = 'https://jsonplaceholder.typicode.com/users';
  getAllusers(): Observable<user[]> {
    return this.httpClinet.get<user[]>(this.userapi);
  }
}
