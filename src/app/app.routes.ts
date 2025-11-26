import { Routes } from '@angular/router';
import { HeaderComponent } from './components/shared/header-component/header-component';
import { PostComponent } from './components/post/post-component/post-component';
import { Component } from '@angular/core';
import { FullPost } from './components/post/full-post/full-post';
import { CommentsComponent } from './components/comments-component/comments-component';
import { PaginatedPosts } from './paginated-posts/paginated-posts';
import { UsersComponent } from './components/users-component/users-component';
export const routes: Routes = [
  { path: '', component: PaginatedPosts },
  {
    path: 'post/:userId',
    component: FullPost,
  },
  { path: 'post/comment', component: CommentsComponent },
  {path:'post/user',component:UsersComponent

  }
];
