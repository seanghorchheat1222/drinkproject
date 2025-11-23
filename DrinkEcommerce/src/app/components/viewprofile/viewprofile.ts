import { HttpClient } from "@angular/common/http";
import { Component, OnInit, ɵɵdeferPrefetchOnViewport } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { UserServce } from "../../services/user.service";
import { UserAccount, UserUpdate } from "../../models/user.model";

@Component({
  selector: 'app-viewprofile',
  standalone: false,
  templateUrl: '../../templates/viewprofile/index.html',
  styleUrl: '../../templates/viewprofile/style.css'
})

export class ViewprofileComponent implements OnInit{
   isEdit = true;
  
   id: number = 0;

   userData: UserAccount =  {
    id: 0,
    username: '',
    password: '',
    phone: '',
    location: ''
  };

  constructor(private route: ActivatedRoute, private userSerivce: UserServce){}
 


ngOnInit(): void {
  this.route.paramMap.subscribe(params => {
    const id = Number(params.get('id'));
    
    if(id){
        this.userSerivce.getUser(id).subscribe({
          next: (res) =>  this.userData = res,
          error: () => alert("User not found"),
        })
    }
  });
}

isOnEdit(){
  this.isEdit = false;
}

isOnCanel(){
  this.isEdit = true;
}

isOnUpdate(){
  const updateData: UserUpdate = {
    username: this.userData.username,
    phone: this.userData.phone,
    location: this.userData.location
  }

  this.userSerivce.updateUser(this.userData.id, updateData).subscribe({
    next: (updatedUser) => {
      this.userData = updatedUser;
        this.isEdit = true;
    },
    error: (err) => {
      alert(err);
    }
  })

}



}