import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { FileUploadService } from '../service/file-upload-service';

@Component({
  selector: 'app-file-upload',
  styleUrl: './file-upload.css',
  templateUrl: './file-upload.html',
  standalone:true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
  ],
})
export class FileUpload {
  selectedFile: File | null = null;
  errorMessage: string | null = null;

  private readonly MAX_SIZE_BYTES = 2 * 1024 * 1024; // 2MB
  private readonly ALLOWED_TYPES = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];

  constructor(private dialogRef: MatDialogRef<FileUpload>,private readonly fileUploadService:FileUploadService) {}

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.validateAndSetFile(input.files[0]);
    }
  }

  validateAndSetFile(file: File): void {
    this.errorMessage = null;

    // Validate File Extension / MIME Type
    const isPdfOrWord = this.ALLOWED_TYPES.includes(file.type) || 
      /\.(pdf|doc|docx)$/i.test(file.name);

    if (!isPdfOrWord) {
      this.selectedFile = null;
      this.errorMessage = 'Invalid file type. Please upload a PDF or Word document (.pdf, .doc, .docx).';
      return;
    }

    // Validate File Size (2MB Limit)
    if (file.size > this.MAX_SIZE_BYTES) {
      this.selectedFile = null;
      this.errorMessage = `File size exceeds 2MB limit (Selected: ${this.getFormattedSize(file.size)}).`;
      return;
    }

    this.selectedFile = file;
  }

  removeFile(event: MouseEvent): void {
    event.stopPropagation();
    this.selectedFile = null;
    this.errorMessage = null;
  }

  getFormattedSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    else return (bytes / 1048576).toFixed(2) + ' MB';
  }

  onCancel(): void {
    this.dialogRef.close(null);
  }

  onSave(): void {
    if (this.selectedFile && !this.errorMessage) {
      this.dialogRef.close(this.selectedFile);
    }
  
    const payload={file:this.selectedFile || null, userId:1}
     this.fileUploadService.uploadFile(payload)
      .subscribe({
        next: (response) => {
          console.log('Upload successful:', response);
          alert('File uploaded successfully!');
        },
        error: (error) => {
          console.error('Upload failed:', error);
          alert('File upload failed!');
        }
      });
  }
}
