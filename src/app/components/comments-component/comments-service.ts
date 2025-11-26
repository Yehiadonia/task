import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Comment } from '../../models/interface';
import { DataService } from '../../services/data.service';
@Injectable({ providedIn: 'root' })
export class CommentService {
  constructor(private dataserive: DataService) {}
  GetAllComments() {
    return this.dataserive.getAllComments();
    console.log('dd');
  }
}
