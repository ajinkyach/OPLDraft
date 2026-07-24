import { Component, effect, Signal, signal } from '@angular/core';

import { MaterialModule } from '../../material-module';
import { PlayersComponent } from '../players/players.component';
import { DraftSet } from '../../models/draft-set.model';
import { Draft } from '../../models/draft.model';
import { WebApiService } from '../../services/web-api.service';
import { Team } from '../../models/team.model';

@Component({
  selector: 'draft',
  imports: [MaterialModule, PlayersComponent],
  templateUrl: './draft.component.html',
  styleUrl: './draft.component.scss'
})

export class DraftComponent {

  sets: DraftSet[] = [
    {
      name: "Set 1",
      categoryName: "MARQUEE",
      rounds: 2,
      draft: []
    },
    {
      name: "Set 2",
      categoryName: "MARQUEE",
      rounds: 2,
      draft: []
    },
    {
      name: "Set 3",
      categoryName: "ALL ROUNDERS",
      rounds: 2,
      draft: []
    },
    {
      name: "Set 4",
      categoryName: "BATTERS",
      rounds: 2,
      draft: []
    },
    {
      name: "Set 5",
      categoryName: "FAST BOWLERS",
      rounds: 2,
      draft: []
    },
    {
      name: "Set 6",
      categoryName: "WICKET KEEPERS + SPIN BOWLERS",
      rounds: 2,
      draft: []
    },
    {
      name: "Set 7",
      categoryName: "ALL PLAYERS",
      rounds: 2,
      draft: []
    },
    {
      name: "Set 8",
      categoryName: "ALL PLAYERS",
      rounds: 2,
      draft: []
    },
    {
      name: "Set 9",
      categoryName: "ALL PLAYERS",
      rounds: 2,
      draft: []
    }
  ];

  draft: Draft[] = [];

  teams: Signal<Team[]> = signal([]);

  constructor(private webApiService: WebApiService) {
    console.log("Draft constructor");
    this.teams = this.webApiService.teams;
    effect(() => {
      this.initDraft();
    });
  }

  ngOnInit() {
    console.log("Draft ngOnInit");
    this.webApiService.getAllTeams();
  }

  initDraft() {
    var roundNumber = 0;
    var pickNumber = 0;
    for (var s = 0; s < this.sets.length; s++) {
      var randomDraw = [...this.teams()].sort(() => Math.random() - 0.5);
      for (var r = 0; r < this.sets[s].rounds; r++) {
        roundNumber = roundNumber + 1;
        if (roundNumber % 2 == 1) {
          for (var t = 0; t < this.teams().length; t++) {
            var d = new Draft();
            pickNumber = pickNumber + 1;
            d.pickNumber = pickNumber;
            d.roundNumber = roundNumber;
            d.teamId = randomDraw[t].teamID;
            d.teamName = randomDraw[t].name;
            d.skipped = false;
            this.draft.push(d);
          }
        }
        if (roundNumber % 2 == 0) {
          for (var t = this.teams().length - 1; t >= 0; t--) {
            var d = new Draft();
            pickNumber = pickNumber + 1;
            d.pickNumber = pickNumber;
            d.roundNumber = roundNumber;
            d.teamId = randomDraw[t].teamID;
            d.teamName = randomDraw[t].name;
            d.skipped = false;
            this.draft.push(d);
          }
        }
      }
      this.sets[s].draft = [...this.draft];
      this.draft = [];
    }
    console.log(this.draft);
  }
}
