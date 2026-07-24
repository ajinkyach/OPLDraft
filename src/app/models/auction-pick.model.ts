export interface AuctionPick {

    pickID: number;
    playerID: number;
    teamID: number;
    tournamentID: number;
    basePrice: number;
    auctionedPrice: number;
    isDraftPick: boolean;
    pickNumber: number;
    roundNumber: number;
    isTraded: boolean;
    tradedWithID: number | null;
    isActive: boolean;
}