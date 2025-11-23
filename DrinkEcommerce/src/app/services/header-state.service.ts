import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: 'root',
})

export class HeaderStateService{
  private _openLogin = new BehaviorSubject<boolean>(false);
  
  openLogin$ = this._openLogin.asObservable();

  openLogin(){
    this._openLogin.next(true);
  }

  closeLogin(){
    this._openLogin.next(false);
  }
}