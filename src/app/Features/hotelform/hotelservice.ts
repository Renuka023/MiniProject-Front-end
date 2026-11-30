
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Hotelservice {

  constructor(private http: HttpClient) {}

  apiUrl = 'https://localhost:7229/api/reservation/hotels';
  api='https://localhost:7229/api/room/users';

  // Get all hotels
  getHotels() {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Get hotel by ID
  getHotelById(id: number) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  // Create hotel
  createHotel(hotel: any) {
    return this.http.post(this.apiUrl, hotel);
  }

  // Update hotel
  updateHotel(id: number, hotel: any) {
    return this.http.put(`${this.apiUrl}/${id}`, hotel);
  }

  // Delete hotel
  deleteHotel(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
   // Login
  loginHotel(credential: any) {
    return this.http.post(
      'https://localhost:7229/api/room/login',
      credential
    );
  }

  }

