import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-table-list',
  templateUrl: './table-list.component.html',
  styleUrls: ['./table-list.component.css']
})



export class TableListComponent implements OnInit {
  orders: Order[] = [];
  allOrderItems: any[] = [];
  summary: { solarPanelId: number, solarPanelName: string, quantity: number }[] = [];

  customerId = 1; // Replace with actual logged-in customer ID

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<Order[]>(`http://localhost:8081/api/orders/dto/by-customer/1`)
      .subscribe({
        next: (orders) => {
          this.orders = orders;

          // Flatten all order items from all orders
          this.allOrderItems = orders.flatMap(order => order.orderItems.map(item => ({
            ...item,
            orderId: order.id
          })));

          // Group items by solarPanelId to calculate total quantity per panel
          const summaryMap = new Map<number, { solarPanelId: number, solarPanelName: string, quantity: number }>();
          this.allOrderItems.forEach(item => {
            const existing = summaryMap.get(item.solarPanelId);
            if (existing) {
              existing.quantity += item.quantity;
            } else {
              summaryMap.set(item.solarPanelId, {
                solarPanelId: item.solarPanelId,
                solarPanelName: item.solarPanelName,
                quantity: item.quantity
              });
            }
          });
          this.summary = Array.from(summaryMap.values());
        },
        error: err => console.error('Error loading orders', err)
      });
  }
}

export interface OrderItem {
  id: number;
  solarPanelId: number;
  solarPanelName: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: number;
  customerId: number;
  customerName: string;
  orderDate: string;
  status: string;
  orderItems: OrderItem[];
}
