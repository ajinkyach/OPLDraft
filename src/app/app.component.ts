import { Component, Signal, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { WebApiService } from './services/web-api.service';
import { Team } from './models/team.model';
import { HeaderComponent } from './main-layout/header/header';
import { FooterComponent } from './main-layout/footer/footer';
// import { DraftComponent } from "./views/draft/draft.component";
// import { HomeComponent } from "./views/home/home.component";
// import { PlayerDetailsComponent } from "./views/player-details/player-details.component";
// import { PlayersComponent } from "./views/players/players.component";
// import { TeamDetailsComponent } from "./views/team-details/team-details.component";
// import { TournamentDetailsComponent } from "./views/tournament-details/tournament-details.component";
// import { TournamentsComponent } from "./views/tournaments/tournaments.component";

// DraftComponent, HomeComponent, PlayersComponent,
//             PlayerDetailsComponent, TeamDetailsComponent, TournamentDetailsComponent, TournamentsComponent

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  // teams: Signal<Team[]> = signal([]);

  constructor(private webApiService: WebApiService) {
    console.log("App constructor");
    // this.teams = this.webApiService.teams;
  }

  ngOnInit(): void {
    console.log("App ngOnInit");
    // Fetch posts on component initialization
    // this.webApiService.getAllTeams();
  }

}
