import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgClass } from "@angular/common";
import { User } from '../../../core/services/user/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signout',
  imports: [ReactiveFormsModule, NgClass],
  templateUrl: './signout.html',
  styleUrl: './signout.scss'
})
export class Signout {

  errorMsg:string='';
  isLoading:boolean=false;

  private readonly formBuilder = inject(FormBuilder);
  private readonly user = inject(User);
  private readonly router = inject(Router)

  registerForm:FormGroup = this.formBuilder.group({
    name:[null , [Validators.required , Validators.minLength(3)]],
    email:[null , [Validators.required , Validators.email]],
    password:[null , [Validators.required , Validators.pattern(/^[a-zA-Z0-9]{4,}$/)]],
    age:[null , [Validators.required , Validators.min(20)]],
    phone:[null , [Validators.required , Validators.pattern(/^01[0125][0-9]{8}$/)]],
  });

  sendRegister():void {
    if(this.registerForm.valid) {
      this.isLoading = true;
      this.user.signUp(this.registerForm.value).subscribe({
        next:((res) => {
          console.log(res);
          this.isLoading = false;
          if(res.msg === 'done') {
            this.errorMsg='';
            // navigate to sign in
            this.router.navigate(['/signin'])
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
