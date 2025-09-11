export class Squad {

    auctionPickId!: number;
    playerID!: number;
    teamID!: number;
    tournamentID!: number;
    playerName!: string;
    skillID!: number;
    category!: string;
    rating!: number;
    batStyle!: string;
    bowlStyle!: string;
    canKeep!: boolean;
    basePrice!: number;
    auctionedPrice!: number;
    isDraftPick!: boolean;
    pickNumber!: number;
    roundNumber!: number;
    isTraded!: boolean;
    tradedWithName?: string;
    isActive!: boolean;

    constructor() {

    }
}