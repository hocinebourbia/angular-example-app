import { Injectable } from '@angular/core';
import { AppUser } from '../model/user.model';
import { Observable, of, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthenticateService {

  users:Array<AppUser>=[];
  authenticatedUser:AppUser| undefined

  constructor() {
    this.users.push(
      {id:1,username:"user1",password:"1234",roles:["USER"]},
      {id:1,username:"user2",password:"1234",roles:["USER"]},
      {id:1,username:"admin",password:"1234",roles:["ADMIN"]},
    );
   }
   public login(username:string,password:string):Observable<AppUser>{
       let user = this.users.find(u=>u.username==username);
       if(!user){
            return throwError(()=> new Error("bad credentials"));
         }
       if(user?.password!=password){
        return throwError(()=> new Error("bad credentials"));
       } 
       return of(user);
       
   }
   authenticateUser(user: AppUser):Observable<boolean>{
    this.authenticatedUser =  user;
    return of(true);
   }
   isAuthenticate():boolean{
     return this.authenticatedUser != undefined;
   }
   hasRole(role:string):boolean{
    return this.authenticatedUser!.roles.includes(role);
   }
}
