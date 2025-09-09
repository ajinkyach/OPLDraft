import { Injectable, signal, Signal, WritableSignal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, Observable, of } from 'rxjs';
import { Team } from '../models/team.model';
import { Player } from '../models/player.model';

@Injectable({
    providedIn: 'root'
})

export class WebApiService {

    teams: WritableSignal<Team[]> = signal([]);
    players: WritableSignal<Player[]> = signal([]);

    constructor(private _http: HttpClient) { }
    
    getAllTeams(): void {
         this._http.get<any[]>("api/teams")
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
         this._http.get<any[]>("api/players")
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