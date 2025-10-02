import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class User {
  constructor(private httpClient:HttpClient){}

  signUp(data:object):Observable<any> {
    return this.httpClient.post(`${environment.baseUrl}/v1/users/signUp` , data)
  }

  signIn(data:object):Observable<any> {
    return this.httpClient.post(`${environment.baseUrl}/v1/users/signIn` , data)
  }
}
