export class OrderItem{
  productId: number;
  productName: string;
  quantity: number;
  price: number;
  
  constructor(productId: number, productName: string, quantity: number, price: number){
   this.productId = productId;
   this.productName = productName;
   this.quantity = quantity;
   this.price = price
  }
}

export class Order{
 customerName?: string;
 orderItems?: OrderItem[];

 constructor(customerName: string, orderItems: OrderItem[] = []){
   this.customerName = customerName;
   this.orderItems = orderItems;
 }
}