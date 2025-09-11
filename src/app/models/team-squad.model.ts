import { Squad } from "./squad.model";
import { Team } from "./team.model";

export class TeamSquad extends Team {

    squad!: Squad[];

    constructor() {
        super();
    }
}