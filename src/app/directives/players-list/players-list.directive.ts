import { Component, computed, input, Input, InputSignal, signal, Signal, WritableSignal } from '@angular/core';

import { MaterialModule } from '../../material-module';
import { Player } from '../../models/player.model';
import { Categories, CategoriesMap } from '../../enums/categories.enum';

@Component({
  selector: 'players-list-template',
  imports: [ MaterialModule ],
  templateUrl: './players-list.directive.html',
  styleUrl: './players-list.directive.scss'
})

export class PlayersListComponentDirective {

  catFilterVal: number = 0;
  skillFilterVal: string = "";
  sortVal: number = 0;
  searchVal: string = "";

  players: InputSignal<Player[]> = input<Player[]>([]);
  showFilters: InputSignal<boolean> = input<boolean>(false);

  categoryFilterValue: WritableSignal<number> = signal(0);
  skillFilterValue: WritableSignal<string> = signal("");
  sortValue: WritableSignal<number> = signal(0);
  searchValue: WritableSignal<string> = signal("");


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
    if(this.searchValue() != "") {
      playerset = playerset.filter(p => p.name.toLowerCase().includes(this.searchValue().toLowerCase()));
    }
    return playerset;
  });


  constructor() {
    console.log("Players list directive constructor");
  }

  ngOnInit() {
    console.log("Players list directive ngOnInit");
  }

  getPlayerCategory(categoryID: number): string {
    return CategoriesMap[categoryID as Categories].name;
  }

  getPlayerRating(categoryID: number): number {
    return CategoriesMap[categoryID as Categories].rating;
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

  filterPlayers() {
    if(Number(this.catFilterVal) > 0 && Number(this.catFilterVal) < 8) {
        this.categoryFilterValue.set(Number(this.catFilterVal));
    }
    if(this.skillFilterVal != "") {
      this.skillFilterValue.set(this.skillFilterVal);
    }
    if(Number(this.sortVal) == 1 || Number(this.sortVal) == 2) {
      this.sortValue.set(Number(this.sortVal));
    }
    if (this.searchVal != "") {
      this.searchValue.set(this.searchVal);
    }
  }

  resetPlayers() {
    this.catFilterVal = 0;
    this.skillFilterVal = "";
    this.sortVal = 0;
    this.searchVal = "";

    this.categoryFilterValue.set(this.catFilterVal);
    this.skillFilterValue.set(this.skillFilterVal);
    this.sortValue.set(this.sortVal);
    this.searchValue.set(this.searchVal);
  }

}
