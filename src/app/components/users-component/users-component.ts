import { Component, OnInit } from '@angular/core';
import { user } from '../../models/interface';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { UserService } from './user-service';
@Component({
  selector: 'app-users-component',
  imports: [],
  templateUrl: './users-component.html',
  styleUrl: './users-component.css',
})
export class UsersComponent implements OnInit {
  User?: user[];
  constructor(private route: ActivatedRoute, private userserivce: UserService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.userserivce.GetAllUsers().subscribe({
      next: (resData: user[]) => {
        this.User = resData;
      },
    });
  }
}
