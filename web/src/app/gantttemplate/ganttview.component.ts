import { Component } from '@angular/core';
 
@Component({
  selector: 'app-gantt-view',
  templateUrl: './gantt-view.component.html',
})
export class GanttViewComponent {
  start = new Date('2024-12-01');
  end = new Date('2025-07-30');
 
  tasks = [
    {
      id: '1',
      name: 'Infrastructure review',
      start: new Date('2024-12-20'),
      end: new Date('2025-01-15'),
      children: [
        {
          id: '1.1',
          name: 'Plant Survey',
          start: new Date('2024-12-21'),
          end: new Date('2024-12-25'),
        },
        {
          id: '1.2',
          name: 'Teams are allocated',
          start: new Date('2024-12-26'),
          end: new Date('2025-01-01'),
        }
      ]
    },
    {
      id: '2',
      name: 'SCADA, PLC setup',
      start: new Date('2025-01-10'),
      end: new Date('2025-02-20')
    }
  ];
}