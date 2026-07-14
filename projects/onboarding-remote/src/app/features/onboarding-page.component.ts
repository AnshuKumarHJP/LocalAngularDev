import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-onboarding-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <h2>Onboarding</h2>
      <p>Onboarding remote is working!</p>
    </div>
  `
})
export class OnboardingPageComponent {}
