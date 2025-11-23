import { Component } from "@angular/core";
import { Router } from "@angular/router";

@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: '../../templates/layout/index.html',
  styleUrl: '../../templates/layout/style.css'
})

export class LayoutComponent{
 isMenu:boolean = false;
 
 constructor(private router: Router){}

 menuToggle(){
  this.isMenu = !this.isMenu
 }

  addNewDrink(){
  localStorage.removeItem('editDrink');
 }
}