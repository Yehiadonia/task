import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { postService } from '../post-component/post.service';
import { Post } from '../../../models/interface';
import { PostComponent } from '../post-component/post-component';
import { CommentsComponent } from '../../comments-component/comments-component';
import { UsersComponent } from '../../users-component/users-component';
import { user } from '../../../models/interface';
@Component({
  selector: 'app-full-post',
  imports: [RouterLink, CommentsComponent],
  templateUrl: './full-post.html',
  styleUrl: './full-post.css',
})
export class FullPost {
  post?: Post;
  isToggled: boolean = false;
  toggle() {
    this.isToggled = !this.isToggled;
  }

  constructor(private route: ActivatedRoute, private postService: postService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.postService.GetPostById(id).subscribe({
      next: (resData: Post) => {
        this.post = resData;
      },
    });
  }
}
