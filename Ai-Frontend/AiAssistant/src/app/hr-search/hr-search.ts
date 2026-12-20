import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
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
import { SearchService } from '../service/search-service';
import { finalize } from 'rxjs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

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
    MatDialogModule,
    MatProgressSpinnerModule
  ],
  selector: 'app-hr-search',
  styleUrl: './hr-search.css',
  templateUrl: './hr-search.html',
  standalone:true
})
export class HrSearch {

  searchQuery = '';
  searchResults: any[] = [];

  constructor(private dialog: MatDialog,private readonly _searchService:SearchService){}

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



// Inside your component class:
private cdr = inject(ChangeDetectorRef);

isLoading = false;
errorMessage = '';

onSearch() {
  if (!this.searchQuery?.trim()) {
    return;
  }

  this.isLoading = true;
  this.errorMessage = '';
  this.searchResults = [];

  this._searchService
    .searchDocument({ query: this.searchQuery, userId: 1 })
    .pipe(
      finalize(() => {
        this.isLoading = false;
        this.cdr.detectChanges(); // Forces UI to hide the loader immediately
      })
    )
    .subscribe({
      next: (data: any) => {
        if (Array.isArray(data)) {
          this.searchResults = data;
        } else if (data) {
          this.searchResults = [data];
        } else {
          this.searchResults = [];
        }
        this.cdr.detectChanges(); // Forces UI to show results immediately
      },
      error: (err) => {
        console.error('Search failed:', err);
        this.errorMessage = 'Failed to fetch HR context. Please try again.';
        this.cdr.detectChanges();
      }
    });
}
}