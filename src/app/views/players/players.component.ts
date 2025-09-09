import { Component, signal, Signal } from '@angular/core';
import { RouterModule } from '@angular/router';

import { MaterialModule } from '../../material-module';
import { Player } from '../../models/player.model';
import { WebApiService } from '../../services/web-api.service';
import { Categories } from '../../enums/categories.enum';

@Component({
  selector: 'players',
  imports: [RouterModule, MaterialModule],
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

  getPlayerCategory(categoryID: number): string {
    return Categories[categoryID];
  }

  getPlayerCategoryIcon(skillID: number): string {
    let url = "";
    switch (skillID) {
      case 1:
        url = "./ball.png";
        break;
      case 2:
        url = "./bat.png";
        break;
      case 3:
        url = "./bat-ball.png";
        break;
      case 4:
        url = "./keep.png";
        break;
      default:
        url = "./bat.png";
        break;
    }
    return url;
  }

}
