import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <h2>Attendance</h2>
      <p>Operations remote - Attendance module is working!</p>
    </div>
  `
})
export class AttendanceComponent {}

@Component({
  selector: 'app-generate-docs',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <h2>Generate Documents</h2>
      <p>Operations remote - Generate Documents module is working!</p>
    </div>
  `
})
export class GenerateDocsComponent {}

@Component({
  selector: 'app-import-master',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <h2>Import Master</h2>
      <p>Operations remote - Import Master module is working!</p>
    </div>
  `
})
export class ImportMasterComponent {}
