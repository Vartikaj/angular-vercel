import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../interface/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http:HttpClient) { 

  }

  getUserData():Observable<User[]>{
    const url = "http://localhost:3000/Users";
    return this.http.get<User[]>(url);
  }
  saveUserData(user:User):Observable<User>{
    const url = "http://localhost:3000/Users";
    return this.http.post<User>(url, user);
  }

  deleteUserData(id:string):Observable<User>{
    const url = "http://localhost:3000/Users";
    return this.http.delete<User>(url+ "/"+id);
  }

  updateUserData(id:string):Observable<User>{
    const url = "http://localhost:3000/Users";
    return this.http.get<User>(url + "/" +id);
  }

  updateData(user:User):Observable<User>{
    const url = "http://localhost:3000/Users";
    return this.http.put<User>(url + "/" + user.id, user);
  }
}
