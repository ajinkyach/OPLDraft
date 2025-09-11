import { Squad } from "./squad.model";
import { Team } from "./team.model";
import { Tournament } from "./tournament.models";

export class TeamSquad extends Team {

    squad!: Squad[];
    winnings?: Tournament[];
    runnerUps?: Tournament[];

    constructor() {
        super();
    }
}