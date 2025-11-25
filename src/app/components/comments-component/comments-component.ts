import { Component, inject, OnInit, Input } from '@angular/core';
import { CommentService } from './comments-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FullPost } from '../post/full-post/full-post';
import { Comment } from '../../models/interface';

@Component({
  selector: 'app-comments-component',
  imports: [],
  templateUrl: './comments-component.html',
  styleUrl: './comments-component.css',
})
export class CommentsComponent implements OnInit {
  private commentservice = inject(CommentService);

  comments: Comment[] = [];

  @Input({ required: true }) postid!: number;
  ngOnInit() {
    this.commentservice.GetAllComments().subscribe({
      next: (resData: Comment[]) => {
        this.comments = [];
        for (let comment of resData) {
          if (comment.postId === this.postid) {
            this.comments.push(comment);
          }
        }
      },
    });
  }
}
