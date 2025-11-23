export class Drink{
  id!: number;
  drinkName?: string;
  imageUrl?: string;
  price?: number;
  description?: string;
  barcode?: string

  constructor(id: number, drinkName: string, price: number, description: string, barcode: string){
    this.id = id;
    this.drinkName = drinkName;
    this.price = price;
    this.description = description;
    this.barcode = barcode;
  }
}

export interface CartItem{
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
}