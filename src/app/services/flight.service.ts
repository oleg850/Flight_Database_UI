import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class FlightService {

  serverUrl: string = environment.serverUrl;

  constructor(private http: HttpClient) { }

  getFlight() {
    return this.http.get(`${this.serverUrl}/flights`);
  }

  addFlight(flight: any) {
    return this.http.post(`${this.serverUrl}/flights`, flight);
  }

  deleteFlight(_id: string) {
    return this.http.delete(`${this.serverUrl}/flights/${_id}`);
  }

  updateFlight(flight: any) {
    return this.http.put(`${this.serverUrl}/flights/${flight._id}`, flight);
  }
}