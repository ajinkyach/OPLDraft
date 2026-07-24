export class Tournament {

    tournamentID!: number;
    name!: string;
    year!: number;
    teamsCount!: number;
    isRoundRobin!: boolean;
    rounds!: number;
    winningTeamID?: number;
    runnersUpID?: number;
    orangeCap?: number;
    purpleCap?: number;
    playerOfTheSeriesID?: number;
    isActive!: boolean;

    constructor() {

    }
}