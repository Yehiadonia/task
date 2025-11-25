import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DataService } from '../../../services/data.service';
import { Post } from '../../../models/interface';

@Injectable({ providedIn: 'root' })
export class postService {
  constructor(private dataservice: DataService) {}

  GetPosts() {
    return this.dataservice.getAll();
  }
  GetPostById(id: number) {
    return this.dataservice.getPostId(id);
  }
}
