import { Component, inject, OnInit } from '@angular/core';
import { Post } from '../models/interface';
import { postService } from '../components/post/post-component/post.service';
import { PostComponent } from '../components/post/post-component/post-component';
import { RouterLink } from '@angular/router';
import { UsersComponent } from '../components/users-component/users-component';
import { user } from '../models/interface';
import { UserService } from '../components/users-component/user-service';

@Component({
  selector: 'app-paginated-posts',
  imports: [RouterLink],
  templateUrl: './paginated-posts.html',
  styleUrl: './paginated-posts.css',
})
export class PaginatedPosts implements OnInit {
  private postservice = inject(postService);
  posts: Post[] = [];
  currentpage: number = 1;
  pagesize: number = 10;
  ngOnInit(): void {
    this.postservice.GetPosts().subscribe({
      next: (res: Post[]) => {
        this.posts = res;
      },
    });
  }
  getPostsPerPage(): Post[] {
    const start = (this.currentpage - 1) * this.pagesize;
    const end = start + this.pagesize;
    return this.posts.slice(start, end);
  }
  get TotalPages(): number {
    return Math.ceil(this.posts.length / this.pagesize);
  }
  nextpage() {
    this.currentpage++;
  }
  prevpage() {
    this.currentpage--;
  }
  isToggled: boolean = false;
  toggle() {
    this.isToggled = true;
  }
  getuser(this.postId){
return this.userserivce.
  }
  
}
