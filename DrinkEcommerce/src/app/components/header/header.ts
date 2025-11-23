import { Component, OnChanges, OnInit } from "@angular/core";
import { UserAccount, UserLogin } from "../../models/user.model";
import { UserServce } from "../../services/user.service";
import { Router } from "@angular/router";
import { HeaderStateService } from "../../services/header-state.service";

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: '../../templates/header/index.html',
  styleUrl: '../../templates/header/style.css'
})

export class HeaderComponent implements OnInit{
  

  isMenuOpen: boolean = false;
  isProfileOpen: boolean = false;
  isProfileOpenActive: boolean = false;
  isSignIn: boolean = true;
  isValidatelert: boolean = false
  isInvalidUsernameorpassword: boolean = false;
  name: string | null = null;

  // form fields
  username: string = "";
  password: string = "";
  phone: string = "";
  location: string = "";
  isComfirmpassword: string = ''

  token: string | null = null;
  
  constructor(private userService: UserServce, private router: Router, private headerState : HeaderStateService){}
  
  ngOnInit(): void {
    this.token = localStorage.getItem('token');
    if(this.token){
      this.isProfileOpenActive = true;
    }


    this.name = localStorage.getItem('name');

    this.headerState.openLogin$.subscribe((shouldOpen) => {
      if(shouldOpen){
             this.isProfileOpen = true;
      }
    })

  }

  isSignin(){
    this.isSignIn = true;
    this.isInvalidUsernameorpassword = false;
    this.isValidatelert = false;
  }


    isSignUp(){
    this.isSignIn = false
    this.isInvalidUsernameorpassword = false;
    this.isValidatelert = false;
  }

  toggleMenu(): void{
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleProfile(): void{
   if(this.token){
    this.isProfileOpenActive = !this.isProfileOpenActive;
   }else{
    this.isProfileOpen = !this.isProfileOpen;
   }

   this.isValidatelert = false
  }
  

  signIn(){
   
     if(this.username == "" || this.password == ""){
              this.isValidatelert = true;
     }else{
    const login: UserLogin ={
      username: this.username,
      password: this.password
    };

    this.userService.singIn(login).subscribe({
      next: (res: any) => {
      if(res && res.token){
        localStorage.setItem('token', res.token);
        this.token = res.token;
         
        if(res.userId){
          localStorage.setItem('userId', res.userId);
        }

        if(res.name){
          localStorage.setItem('name', res.name);
          const name = localStorage.getItem('name');
          this.name = name
        }

        this.isProfileOpen = false;

        this.isProfileOpenActive = true;

        this.username = "";
        this.password = "";
      }
      else{
        alert("Login failed");
      }
    },
    error: (err) => {
      if(err.status === 401){
        this.isInvalidUsernameorpassword = true;
      }
    }
    }
      
      );

       this.isValidatelert = false;
     }
  }


  signUp(){
   if(this.username == "" || this.password == "" || this.phone == "", this.location == ""){
     this.isValidatelert = true;
   }else{

    const newUser: UserAccount ={
      id: 0,
      username : this.username,
      password : this.password,
      phone: this.phone,
      location: this.location
    };

    this.userService.singUp(newUser).subscribe({
      next:() => {
        alert("Sign up successfully!");
        this.isSignIn = false;
      
        this.username = "";
        this.password = "";
        this.phone = "";
        this.location = "";
        this.isComfirmpassword = "";
        
        this.isSignIn = true;
      },
      error: (err) => {
        alert("Sign up faild:" + err.error);
      }
    })
   }
  
  }

  logout(){
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("name");
    this.token = null;
    
    this.isProfileOpenActive = false;
    this.isProfileOpen = false;
    this.isSignIn = true;
  }
   
  showPassword = false;
  togglePassword(){
    this.showPassword = !this.showPassword;
  }


  onViewProfile(){
    const userId = Number(localStorage.getItem('userId'));

    if(!userId){
      alert('You are not logged in');
      return;
    }
    this.router.navigate(['/viewprofile', userId]);
    this.isProfileOpenActive = false
  }
  


}