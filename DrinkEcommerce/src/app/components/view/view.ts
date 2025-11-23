import { Component, OnInit } from "@angular/core";
import { Drink } from "../../models/drink.model";
import { DrinkService } from "../../services/drink.service";
import { ActivatedRoute, Route, Router } from "@angular/router";

@Component({
  selector: 'app-view',
  standalone: false,
  templateUrl: '../../templates/view/index.html',
  styleUrl: '../../templates/view/style.css'
})

export class ViewComponent implements OnInit{
  viewDrink: Drink | null = null;
  Cart: [] = [];
  quantity: number = 1


  constructor(private drinkService: DrinkService, private route: ActivatedRoute){}

  ngOnInit(): void {
   const id = this.route.snapshot.paramMap.get('id');
   if(id){
    this.drinkService.getDrinkByid(+id).subscribe({
      next: (res) => {
        this.viewDrink = res;
      },
      error: (err) => console.log('Error loading drink:', err)
    })
   }
  }

  
  prevQuantity(){
    if(this.quantity > 1){
    this.quantity = this.quantity - 1
    }
  }

  nextQuantity(){
    this.quantity = this.quantity + 1
  }

  addtoCart(){
    if(!this.viewDrink) return;  // if viewDrink null, undefined or false then stop function

    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');

    const existingItem = existingCart.find((item: any) => item.id === this.viewDrink!.id);

    if(existingItem){
      existingItem.quantity += this.quantity;
    }else{
      existingCart.push({
        id: this.viewDrink.id,
        name: this.viewDrink.drinkName,
        price: this.viewDrink.price,
        imageUrl: this.viewDrink.imageUrl,
        quantity: this.quantity
      });
    }

    localStorage.setItem('cart', JSON.stringify(existingCart));

    alert(`${this.viewDrink.drinkName} add to cart!`);

    this.quantity = 1;
  }

  
  
}