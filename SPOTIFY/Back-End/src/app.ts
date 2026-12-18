import express, { Express, Request, Response } from "express";
import { APICONFIG } from "./config/apiConfig";
import { trackRouter } from "./routes/trackRoutes";
import { artistRouter } from "./routes/artistRoutes";
import { countryRouter } from "./routes/countryRoutes";
import { userRouter } from "./routes/userRoutes";
import { playlistRouter } from "./routes/playlistRoutes";
import { historyRouter } from "./routes/historyRoutes";
import { albumRouter } from "./routes/albumRoutes";
import { playlistTrackRouter } from "./routes/playlistTrackRoutes";
import { albumTrackRouter } from "./routes/albumTrackRoutes";
import { likesRouter } from "./routes/likesRoutes";
import cors from "cors";
import { corsOptions } from "./config/cors";
import path from "path";

export const app: Express = express();

app.use(express.json());

app.use(cors(corsOptions));

app.use(
    "/track_audios",
    express.static(path.join(process.cwd(), "src", "track_audios"))
);

app.get("/", (_req: Request, res: Response) => {
    return res.json(JSON.stringify(APICONFIG));
});

app.use("/tracks", trackRouter);

app.get("/", (_req: Request, res: Response) => {
    return res.json(JSON.stringify(APICONFIG));
});

app.use("/tracks", trackRouter); // fet
app.use("/artists", artistRouter); // fet
app.use("/countries", countryRouter); // fet
app.use("/users", userRouter); // fet
app.use("/playlists", playlistRouter); // fet
app.use("/histories", historyRouter); // fet
app.use("/albums", albumRouter); // fet
app.use("/playlisttracks", playlistTrackRouter); // fet
app.use("/albumtracks", albumTrackRouter); // fet
app.use("/likes", likesRouter); // fet

//bon dia