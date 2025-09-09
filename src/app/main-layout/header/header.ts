import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { MatSlideToggleChange } from '@angular/material/slide-toggle';

import { MaterialModule } from '../../material-module';

@Component({
  selector: 'header',
  imports: [FormsModule, RouterLink, MaterialModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent {
  isDarkMode = signal(false);

  onToggleChange(event: MatSlideToggleChange): void {
    this.isDarkMode.set(event.checked);
    // Perform actions based on the new state (e.g., update a variable, call a service)
    if (this.isDarkMode()) {
      document.body.classList.add('dark-mode');
      localStorage.setItem("dark-mode", 'true');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem("dark-mode", 'false');
    }
  }
}
