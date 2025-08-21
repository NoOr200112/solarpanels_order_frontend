import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8081/api/customers'; 

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    // IMPORTANT: withCredentials allows sending cookies for session
    return this.http.post(`${this.apiUrl}/login`, { email, password }, { withCredentials: true });
  }

  signup(data: { name: string; email: string; password: string }) {
    return this.http.post(`${this.apiUrl}/signup`, data, { withCredentials: true });
  }
}
