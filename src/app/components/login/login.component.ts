import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticateService } from 'src/app/services/authenticate.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginFormGroup!:FormGroup;
  errorMessage!:string;
  constructor(private authservice:AuthenticateService,private fb:FormBuilder,private route:Router){

  }
  ngOnInit(): void {
    this.loginFormGroup=this.fb.group({
      username:this.fb.control(""),
      password:this.fb.control(""),
    }
    );
  }
  
  handleLogin(){
    let username = this.loginFormGroup.value.username;
    let password = this.loginFormGroup.value.password;
    this.authservice.login(username,password).subscribe({
      next:(data)=>{
        this.authservice.authenticateUser(data);
        this.route.navigateByUrl("/admin/products");
      },error:(err)=>{
        this.errorMessage=err;
        console.log(err);
      }
    });
  }

  

}
