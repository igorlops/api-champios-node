import players from "../data/players.json";

export interface PlayerModel {
    id: number;
    name: string;
    club:string;
    nationality: string;
    position: string;
    statistics: {
        Overall: number;
        Pace: number;
        Shooting: number;
        Passing: number;
        Dribbling: number;
        Defending: number;
        Physical: number;
    }
}


export const dataPlayerTest: Array<PlayerModel> = players;