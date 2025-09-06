import { Request, Response } from "express";
import { createNewPlayerService, deletePlayerByIdService, getPlayerByIdService, getPlayersService, updatePlayerService } from "../services/players-services";

export const getAllPlayers = async (req: Request, res:Response) => {

    const responsePlayersAll = await getPlayersService();
    res.status(responsePlayersAll.statusCode).json(responsePlayersAll);
}
export const getPlayer = async (req: Request, res:Response) => {
    const id = parseInt(req.params.id);
    console.log(id)
    const responsePlayer = await getPlayerByIdService(id);
    res.status(responsePlayer.statusCode).json(responsePlayer);
}

export const createPlayer = async (req: Request, res: Response) => {
    const dataPlayer = req.body;
    const playerInserted = await createNewPlayerService(dataPlayer);
    res.status(playerInserted.statusCode).json(playerInserted)
}
export const deletePlayer = async (req: Request, res:Response) => {
    const id = parseInt(req.params.id);
    console.log(id)
    const responsePlayerDeleted = await deletePlayerByIdService(id);
    res.status(responsePlayerDeleted.statusCode).json(responsePlayerDeleted);
}
export const updatePlayer = async (req: Request, res:Response) => {
    const id = parseInt(req.params.id);
    const data = req.body;

    const responsePlayerDeleted = await updatePlayerService(id, data);
    res.status(responsePlayerDeleted.statusCode).json(responsePlayerDeleted);
}