import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  private apiUrl = 'http://localhost:8081/api/search';
  constructor(private http: HttpClient) {}

  searchDocument(payload:{query:string,userId:number}):Observable<any>{
     return this.http.post<any>(this.apiUrl,payload)
  }
}
