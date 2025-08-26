import { Component } from '@angular/core';
import { UserService } from '../service/user.service';
import { User } from '../interface/user';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-user',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  constructor(private userService:UserService){}
  userData: User[] = [];
  selectedUser:User | undefined;

  ngOnInit(){
    this.getData();
  }

  getData(){
    this.userService.getUserData().subscribe((data: User[]) => {
      console.log(data);
      this.userData = data;
    });
  }

  addUser(formData: User){
    if(!this.selectedUser){
      this.userService.saveUserData(formData).subscribe((data:User) =>
      {
        console.log(data);
        this.getData();
      });
    } else {
      //console.log("Update user", formData);
      this.userService.updateData(formData).subscribe((data:User) =>{
        this.getData();
      });
    }
  }

  deleteUser(id:string){
    this.userService.deleteUserData(id).subscribe((data:User) => {
      this.getData();
    });
  }

  updateUser(id:string){
    this.userService.updateUserData(id).subscribe((data:User) => {
      this.selectedUser = data;
    });
  }




  
}
