import {  HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class  FileUploadService 
 {
     private apiUrl = 'http://localhost:8081/api/documents/upload';

  constructor(private http: HttpClient) {}

  uploadFile(payload: { file: any; userId: number }): Observable<any> {

    const formData = new FormData();

    formData.append('file', payload.file);
    formData.append('userId', payload.userId.toString());

    return this.http.post<any>(
      this.apiUrl,
      formData
    );
  }
}
