import { Injectable } from "@angular/core";
import { environment } from "../environments/environment";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Observable } from "rxjs";
import { Drink } from "../models/drink.model";

@Injectable({
  providedIn: 'root'
})

export class DrinkService{
  private url = `${environment.apiUrl}/drink`

  constructor(private http: HttpClient){}

  // private getHeaders(): HttpHeaders{
  //    return new HttpHeaders({
  //     'Content-Type': 'application/json',   // can not be used with FormData, json content type for json payload
  //     'x-api-key': environment.apiKey,
  //    })
  // }

  getAllDrink(): Observable<Drink[]>{
      return this.http.get<Drink[]>(this.url); 
  }

  setDrink(formData: FormData): Observable<Drink>{
    return this.http.post<Drink>(this.url, formData);
  } 

  updateDrink(id: number, formData: FormData): Observable<Drink>{
    return this.http.put<Drink>(`${this.url}/${id}`, formData);
  }

  deleteDrink(id: number): Observable<any>{
      return this.http.delete(`${this.url}/${id}`);
  }

  
}