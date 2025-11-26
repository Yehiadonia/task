import { Injectable } from '@angular/core';
import { UsersComponent } from './users-component';
import { user } from '../../models/interface';
import { DataService } from '../../services/data.service';

@Injectable({ providedIn: 'root' })
export class UserService {
  
  constructor(private datservice: DataService,user:user) {}
  GetAllUsers() {
    return this.datservice.getAllusers();
  }
  Getuserbyid(userid:number) {
    return this.GetAllUsers.
  }
}
