export class UserAccount
{
  id!: number;
  username!: string;
  phone!: string;
  password!: string;
  location!: string;

  constructor(id: number, username: string, phone: string, password: string, location: string){
    this.id = id;
    this.username = username;
    this.phone = phone;
    this.password = password;
    this.location = location;
  }
}

export class UserLogin{
   username!: string 
   password!: string 

   constructor(username: string, password: string){
    this.username = username;
    this.password = password;
   }
}

export class UserUpdate{
  username?: string;
  phone?: string;
  location?: string;
  
  constructor(username?: string, phone?: string, location?: string){
   this.username = username;
   this.phone = phone;
   this.location = location;
  }
}