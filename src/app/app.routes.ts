import { Routes } from '@angular/router';

import { DraftComponent } from "./views/draft/draft.component";
import { HomeComponent } from "./views/home/home.component";
import { PlayerDetailsComponent } from "./views/player-details/player-details.component";
import { PlayersComponent } from "./views/players/players.component";
import { TeamDetailsComponent } from "./views/team-details/team-details.component";
import { TournamentDetailsComponent } from "./views/tournament-details/tournament-details.component";
import { TournamentsComponent } from "./views/tournaments/tournaments.component";


export const routes: Routes = [
    { path: '', component: HomeComponent, title: 'Home Page' }, // Default route
    { path: 'players', component: PlayersComponent, title: 'Players' },
    { path: 'players/:id', component: PlayerDetailsComponent, title: 'Player Details' },
    { path: 'teams/:id', component: TeamDetailsComponent, title: 'Team Details' },
    { path: 'tournaments', component: TournamentsComponent, title: 'Tournaments' },
    { path: 'tournaments/:id', component: TournamentDetailsComponent, title: 'Tournaments Details' },
    { path: 'draft/:id', component: DraftComponent, title: 'Draft' }
];
