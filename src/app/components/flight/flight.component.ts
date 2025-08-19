import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FlightService } from '../../services/flight.service';
import { FormsModule } from '@angular/forms';

export class Flight {
  _id: string | undefined;
  departLocation: string | undefined;
  destination: string | undefined;
  price: number | undefined;
  pilot: {
    name: string;
    age: number;
    numOfFlights: number;
  } | undefined;
}

@Component({
  standalone: true,
  selector: 'app-flight',
  imports: [NgFor, NgIf, FormsModule],
  templateUrl: './flight.component.html'
})
export class FlightComponent implements OnInit { 

  FLIGHTS: any;
  _id: string | undefined;
  departLocation: string | undefined;
  destination: string | undefined;
  price: number | undefined;
  pilotName: string | undefined;
  pilotAge: number | undefined;
  pilotNumOfFlights: number | undefined;

  constructor(private service: FlightService) {}

  getFlight(): void {
    this.service.getFlight().subscribe(response => {
      this.FLIGHTS = response;
    })
  }

  addFlight(): void {
    let newFlight = {
      departLocation: this.departLocation,
      destination: this.destination,
      price: this.price,
      pilot: {
        name: this.pilotName,
        age: this.pilotAge,
        numOfFlights: this.pilotNumOfFlights
      }
    };

    this.service.addFlight(newFlight).subscribe(response => {
      this.getFlight();
      this.resetForm();
    });
  }

  resetForm(): void {
    this._id = undefined;
    this.departLocation = undefined;
    this.destination = undefined;
    this.price = undefined;
    this.pilotName = undefined;
    this.pilotAge = undefined;
    this.pilotNumOfFlights = undefined;
  }

  ngOnInit() {
    this.getFlight();
  }

  selectFlight(flight: Flight) {
    this._id = flight._id;
    this.departLocation = flight.departLocation;
    this.destination = flight.destination;
    this.price = flight.price;
    this.pilotName = flight.pilot?.name;
    this.pilotAge = flight.pilot?.age;
    this.pilotNumOfFlights = flight.pilot?.numOfFlights;
  }

  deleteFlight(_id: string): void {
    if (confirm('Confirm that this is to be deleted')) {
      this.service.deleteFlight(_id).subscribe(response => {
        this.getFlight();
        this.resetForm();
      });
    }  
  }

  updateFlight(): void {
    let flight = {
      _id: this._id,
      departLocation: this.departLocation,
      destination: this.destination,
      price: this.price,
      pilot: {
        name: this.pilotName,
        age: this.pilotAge,
        numOfFlights: this.pilotNumOfFlights
      }
    }

    this.service.updateFlight(flight).subscribe(response => {
      this.getFlight();
      this.resetForm();
    });
  }
};