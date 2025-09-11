import { Injectable, signal, Signal, WritableSignal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, Observable, of } from 'rxjs';
import { Team } from '../models/team.model';
import { Player } from '../models/player.model';
import { TeamSquad } from '../models/team-squad.model';
import { Tournament } from '../models/tournament.models';

@Injectable({
    providedIn: 'root'
})

export class WebApiService {

    teams: WritableSignal<Team[]> = signal([]);
    players: WritableSignal<Player[]> = signal([]);
    teamSquad: WritableSignal<TeamSquad> = signal(new TeamSquad());
    tournaments: WritableSignal<Tournament[]> = signal([]);

    constructor(private _http: HttpClient) { }
    
    getAllTeams(): void {
         this._http.get<any[]>("api/Teams")
            .pipe(
                    // Catch errors and return an empty array if the call fails
                    catchError(error => {
                        console.error('Error fetching teams:', error);
                        this.teams.set([]);
                        return of([]);
                    })
                )
            .subscribe(teams => {
                    // Set the signal's value when data is received
                    this.teams.set(teams);
                });
    }

    getAllPlayers(): void {
         this._http.get<any[]>("api/Players")
            .pipe(
                    // Catch errors and return an empty array if the call fails
                    catchError(error => {
                        console.error('Error fetching players:', error);
                        this.players.set([]);
                        return of([]);
                    })
                )
            .subscribe(players => {
                    // Set the signal's value when data is received
                    this.players.set(players);
                });
    }

    getTeamSquad(teamID: number, tournamentID: number): void {
         this._http.get<any>("api/teams/" + teamID +"/squad/" + tournamentID)
            .pipe(
                    // Catch errors and return an empty array if the call fails
                    catchError(error => {
                        console.error('Error fetching team squad:', error);
                        this.teamSquad.set(new TeamSquad());
                        return of([]);
                    })
                )
            .subscribe(teamSquad => {
                    // Set the signal's value when data is received
                    this.teamSquad.set(teamSquad);
                });
    }

    getTournaments(): void {
         this._http.get<any>("api/tournaments")
            .pipe(
                    // Catch errors and return an empty array if the call fails
                    catchError(error => {
                        console.error('Error fetching tournaments:', error);
                        this.tournaments.set([]);
                        return of([]);
                    })
                )
            .subscribe(tournaments => {
                    // Set the signal's value when data is received
                    this.tournaments.set(tournaments);
                });
    }
} 








// getDraftsFromLocalStorage() {
//     let data: string | null = localStorage.getItem("drafts");
//     if (data !== null) {

//         // Type is narrowed to string inside this block
//         let drafts: string = data;             
//         return JSON.parse(drafts);
        
//     }
//     return JSON.parse("");
// }