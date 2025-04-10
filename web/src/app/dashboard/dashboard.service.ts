import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  getEmployeeData(month: string): Observable<any> {
    let data: any;
  
    if (month === '2025-03') {
      data = {
        manager: 'Sharon Samvel',
        employees: [
          { name: 'Employee 1', weeklyTaskHours: [5, 8, 15, 35, 9] },
          { name: 'Employee 2', weeklyTaskHours: [7, 35, 5, 8, 10] },
          { name: 'Employee 3', weeklyTaskHours: [35, 18, 14, 19, 21] },
          { name: 'Employee 4', weeklyTaskHours: [20, 50, 25, 30, 35] },
          { name: 'Employee 5', weeklyTaskHours: [7, 6, 5, 8, 10] },
          { name: 'Employee 6', weeklyTaskHours: [15, 18, 14, 45, 21] }
        ]
      };
    } else if (month === '2025-04') {
      data = {
        manager: 'Abishag Priyadharshini',
        employees: [
          { name: 'Employee 1', weeklyTaskHours: [9, 40, 28, 32, 6] },
          { name: 'Employee 2', weeklyTaskHours: [5, 40, 6, 10, 12] },
          { name: 'Employee 3', weeklyTaskHours: [22, 21, 40, 19, 18] },
          { name: 'Employee 4', weeklyTaskHours: [12, 15, 7, 13, 6] },
          { name: 'Employee 5', weeklyTaskHours: [8, 7, 6, 9, 10] },
          { name: 'Employee 6', weeklyTaskHours: [25, 26, 28, 27, 29] }
        ]
      };
    } else {
      // Default data
      data = {
        manager: 'Dharani',
        employees: [
          { name: 'Employee 1', weeklyTaskHours: [0, 0, 0, 0, 0] },
          { name: 'Employee 2', weeklyTaskHours: [0, 0, 0, 0, 0] },
          { name: 'Employee 3', weeklyTaskHours: [22, 21, 40, 19, 18] },
          { name: 'Employee 4', weeklyTaskHours: [12, 15, 7, 13, 6] },
          { name: 'Employee 5', weeklyTaskHours: [8, 7, 6, 9, 10] },
          { name: 'Employee 6', weeklyTaskHours: [25, 26, 28, 27, 29]}
        ]
      };
    }
  
    return of(data);
  }
  

  getProjectData(): Observable<{ total: number, hold: number, inProgress: number }> {
    return of({
      total: 5,
      hold: 1,
      inProgress: 4
    });
  }
}
