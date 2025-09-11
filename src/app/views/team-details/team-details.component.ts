import { Component, computed, signal, Signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';


import { TeamSquad } from '../../models/team-squad.model';
import { WebApiService } from '../../services/web-api.service';
import { MaterialModule } from '../../material-module';
import { Squad } from '../../models/squad.model';
import { Categories } from '../../enums/categories.enum';

@Component({
  selector: 'team-details',
  imports: [MaterialModule],
  templateUrl: './team-details.component.html',
  styleUrl: './team-details.component.scss'
})

export class TeamDetailsComponent {

  textTheme: string = "teamOne";

  teamSquad: Signal<TeamSquad> = signal(new TeamSquad());
  squad: Signal<Squad[]> = computed(() => {
    if (this.teamSquad() !== undefined) {
      return this.teamSquad().squad.sort((a, b) => a.playerName.localeCompare(b.playerName));
    }
    else {
      return [];
    }

  });

  constructor(private webApiService: WebApiService, private route: ActivatedRoute) {
    console.log("Team Details constructor");
    this.teamSquad = this.webApiService.teamSquad;
  }

  ngOnInit() {
    console.log("Team Details ngOnInit");
    this.route.paramMap.subscribe(params => {
      let id = params.get('id');
      this.webApiService.getTeamSquad(Number(id), 2);
      switch (Number(id)) {
        case 1:
          this.textTheme = "teamOne";
          break;
        case 2:
          this.textTheme = "teamTwo";
          break;
        case 3:
          this.textTheme = "teamThree";
          break;
        case 4:
          this.textTheme = "teamFour";
          break;
        case 5:
          this.textTheme = "teamFive";
          break;
      }
    });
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
