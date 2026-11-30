
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Loginservice {

  constructor(private http: HttpClient) {}

  apiUrl = 'https://localhost:7229/api/room/users';

  // Login
  loginHotel(credential: any) {
    return this.http.post(
      'https://localhost:7229/api/room/login',
      credential
    );
  }

  // Register
 registerHotel(credential: any) {
  return this.http.post(
    'https://localhost:7229/api/room/users',
    credential,
    { responseType: 'text' }
  );
}


  }

