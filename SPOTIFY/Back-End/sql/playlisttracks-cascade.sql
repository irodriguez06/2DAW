ALTER TABLE dbo.PlaylistTracks
DROP CONSTRAINT FK_PlaylistTracks_Playlist;

ALTER TABLE dbo.PlaylistTracks
ADD CONSTRAINT FK_PlaylistTracks_Playlist
    FOREIGN KEY (playlist_id)
    REFERENCES dbo.Playlist(id)
    ON DELETE CASCADE;
