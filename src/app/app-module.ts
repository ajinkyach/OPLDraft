import { importProvidersFrom, NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { provideRouter, RouterModule } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { InMemoryWebApiModule } from 'angular-in-memory-web-api';

import { MaterialModule } from './material-module'; 

import { AppComponent } from './app.component';
import { HeaderComponent } from './main-layout/header/header';
import { FooterComponent } from './main-layout/footer/footer';
import { DraftComponent } from "./views/draft/draft.component";
import { HomeComponent } from "./views/home/home.component";
import { PlayerDetailsComponent } from "./views/player-details/player-details.component";
import { PlayersComponent } from "./views/players/players.component";
import { TeamDetailsComponent } from "./views/team-details/team-details.component";
import { TournamentDetailsComponent } from "./views/tournament-details/tournament-details.component";
import { TournamentsComponent } from "./views/tournaments/tournaments.component";

import { httpInterceptor } from './interceptor/http.interceptor';
import { OPLInMemoryDbService } from './services/opl-inmemorydb.service';
import { routes } from './app.routes';

@NgModule({
  declarations: [],
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    RouterModule,
    MaterialModule,
    HeaderComponent, FooterComponent,
    HomeComponent, DraftComponent, PlayersComponent, PlayerDetailsComponent,
    TeamDetailsComponent, TournamentsComponent, TournamentDetailsComponent

  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([httpInterceptor])
    ),
    importProvidersFrom(InMemoryWebApiModule.forRoot(OPLInMemoryDbService, {delay: 200}))
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
