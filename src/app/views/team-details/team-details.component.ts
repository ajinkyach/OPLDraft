import { Component, computed, signal, Signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';


import { TeamSquad } from '../../models/team-squad.model';
import { WebApiService } from '../../services/web-api.service';
import { MaterialModule } from '../../material-module';
import { Squad } from '../../models/squad.model';

@Component({
  selector: 'team-details',
  imports: [MaterialModule],
  templateUrl: './team-details.component.html',
  styleUrl: './team-details.component.scss'
})

export class TeamDetailsComponent {

  textTheme: string = "teamOne";
  teamID: number = 1;
  selectedTournamentID: string = "3";
  teamSquad: Signal<TeamSquad> = signal(new TeamSquad());
  squad: Signal<Squad[]> = computed(() => {
    if (this.teamSquad() !== undefined) {
      return this.teamSquad().squad?.sort((a, b) => a.playerName.localeCompare(b.playerName));
    }
    else {
      return [];
    }

  });

  showDetails: WritableSignal<boolean> = signal(false);
  // rowSpan: Signal<number> = computed(() => {
  //   if(this.showDetails())
  //     return 2;
  //   else 
  //     return 1;
  // });
  calcRowHeight: Signal<string> = computed(() => {
    if(this.showDetails())
      return "2:3";
    else 
      return "1:1";
  });

  constructor(private webApiService: WebApiService, private route: ActivatedRoute) {
    console.log("Team Details constructor");
    this.teamSquad = this.webApiService.teamSquad;
  }

  ngOnInit() {
    console.log("Team Details ngOnInit");
    this.route.paramMap.subscribe(params => {
      let id = params.get('id');
      this.teamID = Number(id);
      this.fetchSquad();
    });
  }

  getTeamLogo(name: string): string {
    if(name) {
      let url = "./" + name + ".png";
      return url;
    }
    else return "";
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

  updateShowDetails(checked: boolean) {
    this.showDetails.set(checked);
  }

  updateSquadDetails(event: any) {
    this.selectedTournamentID = event.value;
    this.fetchSquad();
  }

  fetchSquad() {
    this.webApiService.getTeamSquad(Number(this.teamID), Number(this.selectedTournamentID));
    switch (Number(this.teamID)) {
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
  }

}
