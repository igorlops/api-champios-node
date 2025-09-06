import { Request, Response } from "express";
import { createNewClubService, deleteClubByIdService, getClubByIdService, getClubsService, updateClubService } from "../services/clubs-services";

export const getAllClubs = async (req: Request, res:Response) => {

    const responseClubsAll = await getClubsService();
    res.status(responseClubsAll.statusCode).json(responseClubsAll);
}
export const getClub = async (req: Request, res:Response) => {
    const id = parseInt(req.params.id);
    console.log(id)
    const responseClub = await getClubByIdService(id);
    res.status(responseClub.statusCode).json(responseClub);
}

export const createClub = async (req: Request, res: Response) => {
    const dataClub = req.body;
    const clubInserted = await createNewClubService(dataClub);
    res.status(clubInserted.statusCode).json(clubInserted)
}
export const deleteClub = async (req: Request, res:Response) => {
    const id = parseInt(req.params.id);
    console.log(id)
    const responseClubDeleted = await deleteClubByIdService(id);
    res.status(responseClubDeleted.statusCode).json(responseClubDeleted);
}
export const updateClub = async (req: Request, res:Response) => {
    const id = parseInt(req.params.id);
    const data = req.body;

    const responseClubDeleted = await updateClubService(id, data);
    res.status(responseClubDeleted.statusCode).json(responseClubDeleted);
}