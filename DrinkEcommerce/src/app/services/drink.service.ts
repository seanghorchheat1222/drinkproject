import { Injectable } from "@angular/core";
import { environment } from "../environments/environment";
import { Observable } from "rxjs";
import { Drink } from "../models/drink.model";
import { HttpClient } from "@angular/common/http";
import { Router } from "@angular/router";

@Injectable({ 
  providedIn: 'root'
})

export class DrinkService{
  drinks: Drink [] = []

  private url = `${environment.apiUrl}/drink`;
  
  constructor(private http: HttpClient){}

  getDrink(): Observable<Drink[]>{
     return this.http.get<Drink[]>(this.url);
  }

  getDrinkByid(id: number): Observable<Drink>{
    return this.http.get<Drink>(`${this.url}/${id}`)
  }
  

}