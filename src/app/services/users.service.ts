import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../interface/users';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  constructor(private _http: HttpClient) {}

  getAllUsers(): Observable<User[]> {
    return this._http.get<User[]>(
      'https://68beab239c70953d96ed2186.mockapi.io/users'
    );
  }
}
