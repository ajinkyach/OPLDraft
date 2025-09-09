import { InMemoryDbService } from 'angular-in-memory-web-api';

import { Players } from '../in-memory-data/players-imd';
import { Teams } from '../in-memory-data/teams-imd';
import { Observable } from 'rxjs';

export class OPLInMemoryDbService implements InMemoryDbService {

    constructor() {

    }

    createDb() {
        let players = Players;
        let teams = Teams;

        //let temp = this.getDraftsFromLocalStorage();
        // if (temp && temp.length > 0) {
        //     temp.forEach(bk => {
        //         bookings.push(bk);
        //     });
        // }

        return { players, teams };
    }

    // getAllTeams(reqInfo: any): Observable<any> {
    //     const items = this.;
    //     return reqInfo.utils.createResponse$(() => ({
    //         body: items,
    //         status: 200,
    //     }));
    // }
}