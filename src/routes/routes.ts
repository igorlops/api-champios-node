import { Router } from "express";
import { createPlayer, deletePlayer, getAllPlayers, getPlayer, updatePlayer } from "../controllers/players-controller";
import { createClub, deleteClub, getAllClubs, getClub, updateClub } from "../controllers/clubs-controller";

const router = Router();
router.get('/clubs', getAllClubs)
router.get('/clubs/:id', getClub)
router.post('/clubs', createClub)
router.delete('/clubs/:id', deleteClub)
router.put('/clubs/:id', updateClub)

router.get('/players', getAllPlayers)
router.get('/players/:id', getPlayer)
router.post('/players/', createPlayer)
router.delete('/players/:id', deletePlayer)
router.put('/players/:id', updatePlayer)

export default router;