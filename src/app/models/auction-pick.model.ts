export class AuctionPick {

    id!: number;
    playerID!: number;
    teamID!: number;
    tournamentID!: number;
    basePrice!: number;
    auctionedPrice!: number;
    isDraftPick!: boolean;
    pickNumber!: number;
    roundNumber!: number;
    isTraded!: boolean;
    tradedWithID?: number;
    isActive!: boolean;

    constructor() {

    }
}