import { Component } from '@angular/core';

interface DashboardMetric {
  label: string;
  value: number;
  unit: string;
}

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {

  readonly metrics: DashboardMetric[] = [
    {
      label: 'Parcels Processed',
      value: 24580,
      unit: 'parcels'
    },
    {
      label: 'Sorting Efficiency',
      value: 98.4,
      unit: '%'
    },
    {
      label: 'Active Equipment',
      value: 42,
      unit: 'units'
    },
    {
      label: 'Critical Alerts',
      value: 3,
      unit: 'alerts'
    }
  ];

}