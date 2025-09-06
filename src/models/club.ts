import clubs from "../data/clubs.json";

export interface ClubModel {
    id: number;
    name: string;
}


export const dataClubTest: Array<ClubModel> = clubs;