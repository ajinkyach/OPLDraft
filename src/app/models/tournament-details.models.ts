import { Tournament } from "./tournament.models";

export class TournamentDetails extends Tournament {

    winningTeamName?: string;
    runnersUpName?: string;
    orangeCapName?: string;
    purpleCapName?: string;
    playerOfTheSeriesName?: string;

    constructor() {
        super();
    }
}