import fs from "fs/promises";
import path from "path";

import { dataClubTest, ClubModel } from "../models/club";

export const getClubs = async(): Promise<Array<ClubModel>> => {
    return dataClubTest;
}
export const getClubById = async(id:number): Promise<ClubModel | undefined> => {
    return dataClubTest.find((club) => club.id === id);
}

export const createNewClubRepository = async (data: ClubModel) => {
    const lastID = dataClubTest[dataClubTest.length - 1].id;
    data.id = lastID + 1;
    dataClubTest.push(data);
    const filePath = path.resolve(__dirname, '../data/clubs.json');
    await fs.writeFile(filePath, JSON.stringify(dataClubTest, null, 2), "utf-8");
    return dataClubTest;
};
export const verifyClubExists = async(id:number) => {
    return dataClubTest.findIndex((club) => club.id === id);
}
export const deleteClubByIdRepository = async (index: number) => {
    dataClubTest.splice(index, 1);
    const filePath = path.resolve(__dirname, '../data/clubs.json');
    await fs.writeFile(filePath, JSON.stringify(dataClubTest, null, 2), "utf-8");
    return dataClubTest;
};
export const updateClubRepository = async (index: number, data: any) => {
    dataClubTest[index] = data;
    const filePath = path.resolve(__dirname, '../data/clubs.json');
    await fs.writeFile(filePath, JSON.stringify(dataClubTest, null, 2), "utf-8");
    return dataClubTest;
};
