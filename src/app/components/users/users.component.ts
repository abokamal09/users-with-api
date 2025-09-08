import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { User } from '../../interface/users';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent implements OnInit {
  constructor(private _userS: UsersService) {}

  users: User[] = [];

  ngOnInit(): void {
    this._userS.getAllUsers().subscribe((data) => (this.users = data));
  }
}
