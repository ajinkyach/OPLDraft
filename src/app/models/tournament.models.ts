export class Tournament {

    id!: number;
    name!: string;
    year!: number;
    teamsCount!: number;
    isRoundRobin!: boolean;
    rounds!: number;
    winningTeamID?: number;
    runnersUpID?: number;
    rinningTeamName?: string;
    runnersUpName?: string;
    isActive!: boolean;

    constructor() {

    }
}