import { Router } from "express";
import {
    deletePlaylistTrackController,
    getAllPlaylistTracksController,
    getPlaylistTrackController,
    postPlaylistTrackController,
} from "../controllers/playlistTracksController";

export const playlistTrackRouter: Router = Router();

playlistTrackRouter.get("/", getAllPlaylistTracksController);
playlistTrackRouter.get("/:playlistId/:trackId", getPlaylistTrackController);
playlistTrackRouter.post("/", postPlaylistTrackController);
playlistTrackRouter.delete("/:playlistId/:trackId", deletePlaylistTrackController);
