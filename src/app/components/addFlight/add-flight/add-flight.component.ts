import { Component } from '@angular/core';
import { FlightService } from '../../../services/flight.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-flight',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './add-flight.component.html'
})
export class AddFlightComponent {
  departLocation: string | undefined;
  destination: string | undefined;
  price: number | undefined;
  pilotName: string | undefined;
  pilotAge: number | undefined;
  pilotNumOfFlights: number | undefined;

  constructor(private flightService: FlightService, private router: Router) {}

  addFlight(): void {
    let newFlight = {
      departLocation: this.departLocation,
      destination: this.destination,
      price: this.price,
      pilot: {
        name: this.pilotName || 'none',
        age: this.pilotAge || 0,
        numOfFlights: this.pilotNumOfFlights || 0
      }
    };

    this.flightService.addFlight(newFlight).subscribe(response => {
      this.resetForm();
    });
  }

  resetForm(): void {
    this.departLocation = undefined;
    this.destination = undefined;
    this.price = undefined;
    this.pilotName = undefined;
    this.pilotAge = undefined;
    this.pilotNumOfFlights = undefined;
  }
}