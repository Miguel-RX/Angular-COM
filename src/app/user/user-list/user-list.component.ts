import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { UserInterface } from './UserInterface';
import { Router } from '@angular/router';
import Swal, { SweetAlertIcon } from 'sweetalert2'
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';


@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})

export class UserListComponent {

  private http = inject(HttpClient);
  private router = inject(Router);

  private usersSubject = new BehaviorSubject<UserInterface[]>([]);
  user:Observable<UserInterface[]> = this.usersSubject.asObservable();

  Users: any;
  newUser: UserInterface = {
    id: 0,
    name: "",
    lastname: ""
  };

  navigateTo(path: string){
    this.router.navigate([path]);
  }

  showAlert(status: SweetAlertIcon, message: string){
    const Toast = Swal.mixin({
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 900,
      timerProgressBar: true,
      didOpen: (toast) => { 
      toast.onmouseenter = Swal.stopTimer;
      toast.onmouseleave = Swal.resumeTimer;
    },

    didClose: () => {

      this.router.navigate(["/user/add"])

    }

  })
  Toast.fire({
    icon: status,
    title: message
  });

  }

  //  V
  deleteUser(userId: Number){
    this.deleteUserById(userId);
  }

  /*  Swal.fire({  //ALERT COMUN
      title: status,
      text: 'Do you want to continue',
      icon: status,
      confirmButtonText: 'Cool'
  })
  */    
  //status: SweetAlertIcon  en status, especifico toast.

  getAllUsers() {
      this.http.get<UserInterface[]>("http://localhost:8080/API/Users").subscribe(users => {
        this.usersSubject.next(users);
      })
  };

  addUser() {
    this.newUser.id = 4;
    this.newUser.name = "Jimena";
    this.newUser.lastname = "Capatinta"

    this.http.post("http://localhost:8080/api/user", this.newUser).subscribe(resultado => {
        console.log(resultado)
      });

  }

  //  
  deleteUserById(id: Number){
    this.http.delete(`http://localhost:8080/api/user/${id}`).pipe(
      tap(() => {
        const current = this.usersSubject.getValue();
        this.usersSubject.next(current.filter(u => u.id !== id));
      })
    ).subscribe();
  }

  ngOnInit(){
    this.getAllUsers();
  }


}

