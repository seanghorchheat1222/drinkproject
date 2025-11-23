import { Component, OnInit } from "@angular/core";
import { Drink } from "../../models/drink.model";
import { DrinkService } from "../../services/drink.service";
import { Router } from "@angular/router";

@Component({
  selector: 'app-viewdrink',
  standalone: false,
  templateUrl: '../../templates/viewdrink/index.html',
  styleUrl: '../../templates/viewdrink/style.css'
})

export class ViewdrinkComponent implements OnInit{
 drinks: Drink[] = [];

 constructor(private drinkService: DrinkService, private router: Router){}

 ngOnInit() {
     this.getDrink();
 }

 getDrink() {
  this.drinkService.getAllDrink().subscribe({
    next: (respone) => {
      this.drinks = respone.reverse();
      console.log(this.drinks);
    },
    error: (err) => {
      console.log('Error getting', err);
    }
 });
 }

 onEdit(drink: Drink){
     localStorage.setItem('editDrink', JSON.stringify(drink));
     this.router.navigate(['/adddrink'], {state: {drink}});
 }

onDelete(id: number){
  this.drinkService.deleteDrink(id).subscribe({
    next: () => {
      this.getDrink();
    },
    error: (err) => console.log("Error delete patient:", err),
  })
}

 
}