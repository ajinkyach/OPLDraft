import { Component, signal, Signal } from '@angular/core';
import { RouterModule } from '@angular/router';

import { MaterialModule } from '../../material-module';
import { Player } from '../../models/player.model';
import { WebApiService } from '../../services/web-api.service';
import { PlayersListComponentDirective } from '../../directives/players-list/players-list.directive';

@Component({
  selector: 'players',
  imports: [RouterModule, MaterialModule, PlayersListComponentDirective],
  templateUrl: './players.component.html',
  styleUrl: './players.component.scss'
})

export class PlayersComponent {

  players: Signal<Player[]> = signal([]);

  constructor(private webApiService: WebApiService) {
    console.log("Players constructor");
    this.players = this.webApiService.players;
  }

  ngOnInit() {
    console.log("Players ngOnInit");
    this.webApiService.getAllPlayers();
  }

}
