import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { FileUpload } from '../file-upload/file-upload';

@Component({
  imports: [
    CommonModule,
    FormsModule,
    MatToolbarModule,
    MatSidenavModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatTableModule,
    MatDialogModule
  ],
  selector: 'app-hr-search',
  styleUrl: './hr-search.css',
  templateUrl: './hr-search.html',
  standalone:true
})
export class HrSearch {

  searchQuery = '';
  searchResults: any[] = [];

  constructor(private dialog: MatDialog){}

  onFileUpload() {
    this.openUploadDialog();
  }
  openUploadDialog(): void {
    const dialogRef = this.dialog.open(FileUpload, {
      width: '480px',
      disableClose: true // Prevents accidental closing by clicking outside
    });

    dialogRef.afterClosed().subscribe((file: File | null) => {
      if (file) {
        console.log('File ready for Spring Boot upload:', file.name, file.size);
        this.uploadFileToBackend(file);
      }
    });
  }

  uploadFileToBackend(file: File): void {
    const formData = new FormData();
    formData.append('file', file);

    // Call your Spring Boot API endpoint here
    // this.http.post('/api/hr/upload', formData).subscribe(...);
  }

  onSearch() {
    // GET /api/hr/search?query=...
  }
}
