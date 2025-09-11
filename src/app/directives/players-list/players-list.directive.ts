import { Component, computed, input, Input, InputSignal, signal, Signal, WritableSignal } from '@angular/core';

import { MaterialModule } from '../../material-module';
import { Player } from '../../models/player.model';
import { Categories } from '../../enums/categories.enum';
import { Ratings } from '../../enums/ratings.enum';

@Component({
  selector: 'players-list-template',
  imports: [ MaterialModule ],
  templateUrl: './players-list.directive.html',
  styleUrl: './players-list.directive.scss'
})

export class PlayersListComponentDirective {

  // players: Signal<Player[]> = signal([]);
  // @Input() players: Player[] = [];
  // @Input() showFilters: boolean = false;

  catFilterVal: number = 0;
  skillFilterVal: string = "";
  sortVal: number = 0;

  players: InputSignal<Player[]> = input<Player[]>([]);
  showFilters: InputSignal<boolean> = input<boolean>(false);

  categoryFilterValue: WritableSignal<number> = signal(0);
  skillFilterValue: WritableSignal<string> = signal("");
  sortValue: WritableSignal<number> = signal(0);
  filteredPlayers: Signal<Player[]> = computed(() => {
    let playerset: Player[] = [...this.players()];
    if(this.categoryFilterValue() > 0 && this.categoryFilterValue() < 8) {
        playerset = playerset.filter(p => p.categoryID == this.categoryFilterValue());
    }
    if(this.skillFilterValue() != "") {
      playerset = playerset.filter(p => p.batStyle == this.skillFilterValue() 
                                     || p.bowlStyle == this.skillFilterValue());
    }
    if(this.sortValue() == 1) {
      playerset = playerset.sort((a, b) => a.name.localeCompare(b.name))
    }
    if(this.sortValue() == 2) {
      playerset = playerset.sort((a, b) => a.categoryID - b.categoryID)
    }
    return playerset;
  });


  constructor() {
    console.log("Players list directive constructor");
    // this.players = this.webApiService.players;
  }

  ngOnInit() {
    console.log("Players list directive ngOnInit");
    // this.webApiService.getAllPlayers();
  }

  getPlayerCategory(categoryID: number): string {
    return Categories[categoryID];
  }

  getPlayerRating(categoryID: number): number {
    var catText = this.getPlayerCategory(categoryID);
    return Ratings[catText as keyof typeof Ratings];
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

  FilterPlayers() {
    if(Number(this.catFilterVal) > 0 && Number(this.catFilterVal) < 8) {
        this.categoryFilterValue.set(Number(this.catFilterVal));
    }
    if(this.skillFilterVal != "") {
      this.skillFilterValue.set(this.skillFilterVal);
    }
    if(Number(this.sortVal) == 1 || Number(this.sortVal) == 2) {
      this.sortValue.set(Number(this.sortVal));
    }
  }

  ResetPlayers() {
    this.catFilterVal = 0;
    this.skillFilterVal = "";
    this.sortVal = 0;

    this.categoryFilterValue.set(this.catFilterVal);
    this.skillFilterValue.set(this.skillFilterVal);
    this.sortValue.set(this.sortVal);
  }

}
