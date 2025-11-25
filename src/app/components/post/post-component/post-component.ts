import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { postService } from './post.service';
import { HttpClient } from '@angular/common/http';
import { Post } from '../../../models/interface';
import { PaginatedPosts } from '../../../paginated-posts/paginated-posts';
@Component({
  selector: 'app-post-component',
  imports: [RouterLink],
  templateUrl: './post-component.html',
  styleUrl: './post-component.css',
})
export class PostComponent implements OnInit {
  private postservice = inject(postService);
  posts: Post[] = [];

  ngOnInit() {
    this.postservice.GetPosts().subscribe({
      next: (resData: Post[]) => {
        this.posts = resData;
      },
    });
  }
}
