import { Component, OnInit } from "@angular/core";
import { Drink } from "../../models/drink.model";
import { DrinkService } from "../../services/drink.service";
import { Router } from "@angular/router";

@Component({
  selector: 'app-main',
  standalone: false,
  templateUrl: '../../templates/main/index.html',
  styleUrl: '../../templates/main/style.css'
})

export class MainComponent implements OnInit{
  isAddtocartalert: boolean = false;
  drinks: Drink[] = [];
  
  constructor(private drinkService: DrinkService, private router: Router){}

  ngOnInit(): void {
      this.onGetdrink();
  }

  onGetdrink(){
    this.drinkService.getDrink().subscribe({
      next: (response) => {
          this.drinks = response;
          console.log(this.drinks);
      },
      error: (err) => console.log('Get Drink:',err)
    })
  }

  onViewDrink(id: number){
     
     this.router.navigate(['/view', id]);
  }

  addtoCart(drink: Drink, quantity: number = 1){
    if(!this.drinks) return;

    const existingCart:any[] = JSON.parse(localStorage.getItem('cart') || '[]');

    const existingItem = existingCart.find((item: any) => item.id === drink.id);

    if(existingItem){
      existingItem.quantity = (existingItem.quantity ?? 0) + quantity;   // existingItem.quantity (if null or undifindend take 0)
    }else{
      existingCart.push({
        id: drink.id,
        name: drink.drinkName,
        price: drink.price,
        imageUrl: drink.imageUrl,
        quantity: quantity
      });
    }

    localStorage.setItem('cart', JSON.stringify(existingCart));
    // alert(`${drink.drinkName} add to cart!`);

    this.addtocartalert();
  }

  
  addtocartalert(){
   this.isAddtocartalert = true;

   setTimeout(() => {
   this.isAddtocartalert = false
   }, 3000) 
  }

   
}




