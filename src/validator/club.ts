import { PlayerModel } from "../models/player";

export const isClubModel = (obj: any): obj is PlayerModel => {
  return (
    typeof obj.name === "string" 
  );
};