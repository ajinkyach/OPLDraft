import { Component, input, InputSignal, Signal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { MatSlideToggleChange } from '@angular/material/slide-toggle';

import { MaterialModule } from '../../material-module';
import { Team } from '../../models/team.model';
import { WebApiService } from '../../services/web-api.service';

@Component({
  selector: 'header',
  imports: [FormsModule, RouterLink, MaterialModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent {
  isDarkMode = signal(false);

  teams: InputSignal<Team[]> = input<Team[]>([]);

  constructor(private webApiService: WebApiService) {
    let value = localStorage.getItem("dark-mode");
    if(value && value === "true")
      this.isDarkMode.set(true);
    else
      this.isDarkMode.set(false);
    this.setLightDarkMode();
  }

  onToggleChange(event: MatSlideToggleChange): void {
    this.isDarkMode.set(event.checked);
    // Perform actions based on the new state (e.g., update a variable, call a service)
    this.setLightDarkMode();
  }

  setLightDarkMode() {
    if (this.isDarkMode()) {
      document.body.classList.add('dark-mode');
      localStorage.setItem("dark-mode", 'true');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem("dark-mode", 'false');
    }
  }

  getTeamLogo(name: string): string {
    if(name) {
      let url = "./" + name + ".png";
      return url;
    }
    else return "";
  }

}
