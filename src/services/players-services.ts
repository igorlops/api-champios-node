import { PlayerModel } from "../models/player";
import { createNewPlayerRepository, deletePlayerByIdRepository, getPlayerById, getPlayers, updatePlayerRepository, verifyPlayerExists } from "../repositories/players-repository";
import { created, error, noContent, ok } from "../utils/http-helper";
import { isPlayerModel } from "../validator/player";

export const getPlayersService = async () => {
    const data = await getPlayers();
    console.log(data)
    let response = null;

    if(data) {
        response = await ok(data);
    } else {
        response = await noContent();
    }
    return response;

}

export const getPlayerByIdService = async ( id: number ) => {
    const data = await getPlayerById(id);
    console.log(data);
    let response = null;
    
    if(data) {
        response = await ok(data);
    } else {
        response = await noContent();
    }
    return response;
}

export const createNewPlayerService = async ( data: PlayerModel ) => {
    if(isPlayerModel(data)) {
        
        
        const playerInserted = await createNewPlayerRepository(data);
        let response = null;
        
        console.log("Estou no service createNewPlayer")
        if(playerInserted) {
            response = await created(playerInserted);
        } else {
            response = await noContent();
        }
        return response;
    }
    return await error("O conteúdo precisa respeitar os campos");
}

export const deletePlayerByIdService = async ( id: number ) => {
    const index = await verifyPlayerExists(id);
    if(index !== -1) {

        const data = await deletePlayerByIdRepository(index);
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
export const updatePlayerService = async ( id: number, data: PlayerModel ) => {
    const index = await verifyPlayerExists(id);
    if(index !== -1) {
        if(isPlayerModel(data)) {
            data.id = id;
            const playerUpdated = await updatePlayerRepository(index,data);
            let response = null;
            
            if(playerUpdated) {
                response = await ok(playerUpdated);
            } else {
                response = await noContent();
            }
            return response;
        }
        return await error('O conteúdo precisa respeitar os campos')
    }
    return await error('O jogador não existe')
} 