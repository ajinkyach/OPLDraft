export class Squad {

    auctionPickID!: number;
    teamID!: number;
    tournamentID!: number;
    playerID!: number;
    playerName!: string;
    skillID!: number;
    categoryID!: number;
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
    isOrangeCap!: boolean;
    isPurpleCap!: boolean;
    isPlayerOfTheSeries!: boolean;


    constructor() {

    }
}