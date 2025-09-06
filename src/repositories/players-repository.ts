import fs from "fs/promises";
import path from "path";

import { dataPlayerTest, PlayerModel } from "../models/player";

export const getPlayers = async(): Promise<Array<PlayerModel>> => {
    return dataPlayerTest;
}
export const getPlayerById = async(id:number): Promise<PlayerModel | undefined> => {
    return dataPlayerTest.find((player) => player.id === id);
}

export const createNewPlayerRepository = async (data: PlayerModel) => {
    const lastID = dataPlayerTest[dataPlayerTest.length - 1].id;
    data.id = lastID + 1;
    dataPlayerTest.push(data);
    const filePath = path.resolve(__dirname, '../data/players.json');
    await fs.writeFile(filePath, JSON.stringify(dataPlayerTest, null, 2), "utf-8");
    return dataPlayerTest;
};
export const verifyPlayerExists = async(id:number) => {
    return dataPlayerTest.findIndex((player) => player.id === id);
}
export const deletePlayerByIdRepository = async (index: number) => {
    dataPlayerTest.splice(index, 1);
    const filePath = path.resolve(__dirname, '../data/players.json');
    await fs.writeFile(filePath, JSON.stringify(dataPlayerTest, null, 2), "utf-8");
    return dataPlayerTest;
};
export const updatePlayerRepository = async (index: number, data: any) => {
    dataPlayerTest[index] = data;
    const filePath = path.resolve(__dirname, '../data/players.json');
    await fs.writeFile(filePath, JSON.stringify(dataPlayerTest, null, 2), "utf-8");
    return dataPlayerTest;
};
