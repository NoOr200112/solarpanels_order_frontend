import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-icons',
  templateUrl: './icons.component.html',
  styleUrls: ['./icons.component.css']
})
export class IconsComponent implements OnInit {
  invoices: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchInvoices();
  }

  fetchInvoices() {
    this.http.get<any[]>('http://localhost:8081/api/invoices')
      .subscribe(data => {
        this.invoices = data;
      }, error => {
        console.error('Failed to fetch invoices', error);
      });
  }

  downloadInvoice(id: number) {
    const url = `http://localhost:8081/api/invoices/1/download`;
    window.open(url, '_blank');
  }
}

