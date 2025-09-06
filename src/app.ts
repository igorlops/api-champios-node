import express, { json, Request, Response} from "express"
import router from "./routes/routes";
import cors from 'cors'

export default function createApp() {
    const app = express();
    
    app.use(json());
    app.use(cors())
    
    const corsOptions = {
        origin:"*"
    }
    app.use("/api",router)

    return app;
}