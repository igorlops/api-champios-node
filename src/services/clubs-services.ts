import { ClubModel } from "../models/club";
import { createNewClubRepository, deleteClubByIdRepository, getClubById, getClubs, updateClubRepository, verifyClubExists } from "../repositories/clubs-repository";
import { created, error, noContent, ok } from "../utils/http-helper";
import { isClubModel } from "../validator/club";

export const getClubsService = async () => {
    const data = await getClubs();
    console.log(data)
    let response = null;

    if(data) {
        response = await ok(data);
    } else {
        response = await noContent();
    }
    return response;

}

export const getClubByIdService = async ( id: number ) => {
    const data = await getClubById(id);
    console.log(data);
    let response = null;
    
    if(data) {
        response = await ok(data);
    } else {
        response = await noContent();
    }
    return response;
}

export const createNewClubService = async ( data: ClubModel ) => {
    if(isClubModel(data)) {
        
        
        const ClubInserted = await createNewClubRepository(data);
        let response = null;
        
        console.log("Estou no service createNewClub")
        if(ClubInserted) {
            response = await created(ClubInserted);
        } else {
            response = await noContent();
        }
        return response;
    }
    return await error("O conteúdo precisa respeitar os campos");
}

export const deleteClubByIdService = async ( id: number ) => {
    const index = await verifyClubExists(id);
    if(index !== -1) {

        const data = await deleteClubByIdRepository(index);
        let response = null;
        
        if(data) {
            response = await ok(data);
        } else {
            response = await noContent();
        }
        return response;
    }
    return await error("Jogador não existe")
}
export const updateClubService = async ( id: number, data: ClubModel ) => {
    const index = await verifyClubExists(id);
    if(index !== -1) {
        if(isClubModel(data)) {
            data.id = id;
            const ClubUpdated = await updateClubRepository(index,data);
            let response = null;
            
            if(ClubUpdated) {
                response = await ok(ClubUpdated);
            } else {
                response = await noContent();
            }
            return response;
        }
        return await error('O conteúdo precisa respeitar os campos')
    }
    return await error('O jogador não existe')
} 