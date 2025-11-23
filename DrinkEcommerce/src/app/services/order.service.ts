import { Injectable } from "@angular/core";
import { environment } from "../environments/environment";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Order } from "../models/order.model";

@Injectable({
  providedIn: 'root'
})

export class OrderService{
  private url = `${environment.apiUrl}/Order`;

  constructor(private http : HttpClient){}

  createOrder(order: Order): Observable<any>{
   return this.http.post(`${this.url}/create`, order)
  }  
}