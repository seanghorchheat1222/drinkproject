import { Component, OnInit } from "@angular/core";
import { Drink } from "../../models/drink.model";
import { DrinkService } from "../../services/drink.service";
import { Route, Router } from "@angular/router";

@Component({
  selector: 'app-adddrink',
  standalone: false,
  templateUrl: '../../templates/adddrink/index.html',
  styleUrl: '../../templates/adddrink/style.css'
})

export class AdddrinkComponent implements OnInit{
  newDrink: Drink = new Drink();
  selectedFile? : File;
  selectImage: string | ArrayBuffer | null = null;
  
  constructor(private drinkService: DrinkService, private router: Router){}

  onFileSelected(event: Event){
   const input = event.target as HTMLInputElement;
   if(input.files && input.files[0]){
     this.selectedFile = input.files[0];


     const reader = new FileReader();
     reader.onload = () => (this.selectImage = reader.result);
     reader.readAsDataURL(this.selectedFile);
   }
  }
  
  ngOnInit(): void {
      const nav = history.state;

      if(nav && nav.drink){
           this.newDrink = nav.drink;
           this.selectImage = nav.drink.imageUrl;
      }else{
        const storedDrink = localStorage.getItem('editDrink');
        if(storedDrink){
          this.newDrink = JSON.parse(storedDrink);
          this.selectImage = this.newDrink.imageUrl || null;
        }
      }
  }

  setDrink(){
    const formData = new FormData();
    formData.append('DrinkName', this.newDrink.drinkName || '');
    formData.append('Price', this.newDrink.price?.toString() || '');
    formData.append('Description', this.newDrink.description || '');
    formData.append('Barcode', this.newDrink.barcode || '');
    
    if(this.selectedFile){
     formData.append('ImageFile', this.selectedFile);
    }


    if(this.newDrink.id && this.newDrink.id !== 0){
      // call put

      this.drinkService.updateDrink(this.newDrink.id, formData).subscribe({
        next: () => {
           this.newDrink = new Drink();
           this.selectImage = null;
           this.selectedFile = undefined;
           localStorage.removeItem('editDrink');
           this.router.navigate(['/viewdrink']);
        },
        error: (err) => console.error("Error adding drink", err)
        
      })
    }else{
    this.drinkService.setDrink(formData).subscribe({
      next:() => {
        this.newDrink = new Drink();
        this.selectImage = null;
        this.selectedFile = undefined;
      },
      error: (err) => {
        console.log('Error adding', err);
      }
    })
  }
    }



}