import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css']
})
export class UserProfileComponent implements OnInit {
  customerData = {
    id: 1, // Example: You can retrieve this from AuthService or localStorage
    name: '',
    email: '',
    address: ''
  };
    username!: string;
    email!: string;
    firstName!: string;
    lastName!: string;
    addressLine!: string;
    city!: string;
    postalCode!: string;
    country!: string;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    // Optionally fetch existing customer data to pre-fill form
    this.http.get<any>('http://localhost:8081/api/customers/1').subscribe(data => {
      this.customerData = data;
    });
  }

  updateProfile(): void {
    const fullName = `${this.firstName} ${this.lastName}`;
    const fullAddress = `${this.addressLine}, ${this.postalCode}, ${this.country}`;

    const updatedCustomer = {
      name: fullName,
      address: fullAddress,
      email: this.email
    };

    const id = this.customerData.id;
    this.http.put(`http://localhost:8081/api/customers/update/${id}`, this.customerData)
      .subscribe({
        next: res => console.log('Profile updated:', res),
        error: err => console.error('Update failed:', err)
      });
  }
}
