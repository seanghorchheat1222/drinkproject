export class Drink{
  id?: number;
  drinkName?: string;
  price?: any;
  description?: string;
  barcode?: string;
  imageUrl?: string;
  
  constructor(id?: number, drinkName?: string, price?: any, description?: string, barcode?: string, imageUrl?: string){
     this.id = id;
     this.drinkName = drinkName;
     this.price = price;
     this.description = description;
     this.barcode = barcode;
     this.imageUrl = imageUrl;
  }
}