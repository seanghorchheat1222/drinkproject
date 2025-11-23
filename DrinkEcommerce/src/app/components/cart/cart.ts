import { Component, OnInit } from "@angular/core";
import { CartItem } from "../../models/drink.model";
import { HeaderStateService } from "../../services/header-state.service";
import { Order, OrderItem } from "../../models/order.model";
import { OrderService } from "../../services/order.service";


@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: '../../templates/cart/index.html',
  styleUrl: '../../templates/cart/style.css'
})

export class CartComponent implements OnInit{

cartItems: CartItem[] = [];
totalPrice: number = 0;

constructor(private headerState: HeaderStateService, private orderService: OrderService){}

ngOnInit(): void {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    this.cartItems = cart;
    this.calculateTotal();
}

calculateTotal(){
  this.totalPrice = this.cartItems.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0)
}

prevQuantity(cartItem: CartItem){
   const cart: CartItem[] = JSON.parse(localStorage.getItem('cart') || '[]');
   
   const item = cart.find(i => i.id === cartItem.id);
   if(item && item.quantity > 1){
    item.quantity -= 1;

    const index = this.cartItems.findIndex(i => i.id === cartItem.id);
    if(index !== -1){
       this.cartItems[index].quantity = item.quantity;
    }
   }
   localStorage.setItem('cart', JSON.stringify(cart));
   this.calculateTotal();
}

nextQuantity(cartItem: CartItem){
  const cart: CartItem[] = JSON.parse(localStorage.getItem('cart') || '[]');

  const item = cart.find(i => i.id === cartItem.id);
  if(item){
    item.quantity += 1;


  const index = this.cartItems.findIndex(i => i.id === cartItem.id)
  if(index !== -1){
    this.cartItems[index].quantity = item.quantity;
  }
}
localStorage.setItem('cart', JSON.stringify(cart)); 
 this.calculateTotal();
}

removeCart(cartItem: CartItem){
  const cart: CartItem[] = JSON.parse(localStorage.getItem('cart') || '[]');

  const updateCart = cart.filter(item => item.id !== cartItem.id);

  localStorage.setItem('cart', JSON.stringify(updateCart));

  this.cartItems = updateCart;
   this.calculateTotal();
}

pay(){
  const token = localStorage.getItem('token');

  if(!token){
    this.headerState.openLogin();
    return;
  }else{
  
    const cart = JSON.parse(localStorage.getItem('cart')|| '[]');
    const customerName = localStorage.getItem('name') || 'Guest';
   
    if(cart.length === 0){
      alert('cart is empty');
      return;
    }


    const orderItems: OrderItem[] = cart.map((item: any) => new OrderItem(
      item.id, item.name, item.quantity || 1, item.price
    ));

    const order = {customerName, orderItems};

    this.orderService.createOrder(order).subscribe({
      next: (res: any) => {
        console.log("Order created," , res);
        alert("Successfullly");
        localStorage.removeItem('cart');

        this.cartItems = [];
        this.totalPrice = 0;
        
      },
      error: (err) => {
        console.log("Error creating order", err)
      }
    
    })
  }
}

}
