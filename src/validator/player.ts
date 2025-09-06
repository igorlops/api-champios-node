import { PlayerModel } from "../models/player";

export const isPlayerModel = (obj: any): obj is PlayerModel => {
  return (
    typeof obj.name === "string" &&
    typeof obj.club === "string" &&
    typeof obj.nationality === "string" &&
    typeof obj.position === "string" &&
    typeof obj.statistics === "object" &&
    typeof obj.statistics.Overall === "number" &&
    typeof obj.statistics.Pace === "number" &&
    typeof obj.statistics.Shooting === "number" &&
    typeof obj.statistics.Passing === "number" &&
    typeof obj.statistics.Dribbling === "number" &&
    typeof obj.statistics.Defending === "number" &&
    typeof obj.statistics.Physical === "number"
  );
};