export interface Match {
    matchID: number;
    tournamentID: number;
    matchNumber: number;
    homeTeamID: number;
    awayTeamID: number;
    matchDate: string | Date; 
    winningTeamID: number | null;
    playerOfTheMatchID: number | null;
    
    isCompleted: boolean;
    isActive: boolean;
}