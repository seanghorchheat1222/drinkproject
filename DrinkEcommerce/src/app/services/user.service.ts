import { Injectable } from "@angular/core";
import { environment } from "../environments/environment";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { UserAccount, UserLogin, UserUpdate } from "../models/user.model";

@Injectable({
   providedIn: 'root'
})

export class UserServce{
  private baseUrl = `${environment.apiUrl}/UserAccount`;

  constructor(private http:HttpClient){}

  singUp(user: UserAccount): Observable<any>{
   return this.http.post<any>(`${this.baseUrl}/signup`, user);
  }

  singIn(login: UserLogin): Observable<any>{
   return this.http.post<any>(`${this.baseUrl}/signin`, login);
  }

  getUser(id: number) {
    return this.http.get<any>(`${this.baseUrl}/getuser/${id}`);
  }

  updateUser(id: number, userUpdate: UserUpdate): Observable<UserAccount>{
   return this.http.put<UserAccount>(`${this.baseUrl}/${id}`, userUpdate)
  }
}