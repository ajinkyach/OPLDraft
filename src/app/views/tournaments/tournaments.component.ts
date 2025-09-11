import { Component, signal, Signal } from '@angular/core';

import { MaterialModule } from '../../material-module';
import { WebApiService } from '../../services/web-api.service';
import { Tournament } from '../../models/tournament.models';

@Component({
  selector: 'tournaments',
  imports: [MaterialModule],
  templateUrl: './tournaments.component.html',
  styleUrl: './tournaments.component.scss'
})

export class TournamentsComponent {

  tournaments: Signal<Tournament[]> = signal([]);
  displayedColumns: string[] = ['id', 'name', 'year', 'teamsCount', 'winningTeamName', 'runnersUpName', 'isActive'];

  constructor(private webApiService: WebApiService) {
    console.log("Tournament constructor");
    this.tournaments = this.webApiService.tournaments;
  }

  ngOnInit() {
    console.log("Tournament ngOnInit");
    this.webApiService.getTournaments();
  }
}
