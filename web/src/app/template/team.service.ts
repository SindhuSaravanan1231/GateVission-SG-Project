import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { Observable } from 'rxjs';
 
 
export interface Role {
  id: number;
  roleName: string;
}
 
export interface Template {
  id: number;
  name: string; // Match what your component expects
}
 
@Injectable({
  providedIn: 'root'
})
export class TeamService {
 
  constructor(private http: HttpClient) { }
 
    getAllRoles(): Observable<Role[]> {
      return this.http.get<Role[]>('https://localhost:56271/api/Template/GetAllRoles');
    }
 
 getAllTemplates(): Observable<Template[]> {
  return this.http.get<Template[]>('https://localhost:56271/api/Template/GetAlltemplates');
}
 
  createProject(projectData: any): Observable<any> {
    return this.http.post('https://localhost:56271/api/Project', projectData);
  }
 
  addTeamMember(teamData: any): Observable<any> {
    return this.http.post('https://localhost:56271/api/Project', teamData);
  }
 
}