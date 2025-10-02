import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgClass } from "@angular/common";
import { User } from '../../../core/services/user/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signin',
  imports: [ReactiveFormsModule, NgClass],
  templateUrl: './signin.html',
  styleUrl: './signin.scss'
})
export class Signin {
  errorMsg:string='';
  isLoading:boolean=false;

  private readonly formBuilder = inject(FormBuilder);
  private readonly user = inject(User);
  private readonly router = inject(Router)

  loginForm:FormGroup = this.formBuilder.group({
    email:[null , [Validators.required , Validators.email]],
    password:[null , [Validators.required , Validators.pattern(/^[a-zA-Z0-9]{4,}$/)]],
  });

  sendLogin():void {
    if(this.loginForm.valid) {
      this.isLoading = true;
      this.user.signIn(this.loginForm.value).subscribe({
        next:((res) => {
          console.log(res);
          this.isLoading = false;
          if(res.msg === 'done') {
            this.errorMsg='';
            // save token in local storage
            localStorage.setItem('token' , res.token)
            // navigate to home
            this.router.navigate(['/home'])
          }
        }),
        error:((err) => {
          console.log(err);
          this.isLoading = false;
          this.errorMsg = err.error.msg;
        })
      })

    }
  }

}
