import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // Notice we are using port 8001 now!
  private baseUrl = 'http://127.0.0.1:8001/api';

  constructor(private http: HttpClient) { }

  // 1. Endpoint to test the connection
  getHelloMessage(): Observable<any> {
    return this.http.get(`${this.baseUrl}/hello/`);
  }

  // 2. Endpoint to send a PDF
  uploadDocument(formData: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/scan/`, formData);
  }

  // 3. Endpoint to login
  loginUser(loginData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/login/`, loginData);
  }
}
