ALTER TABLE dbo.AlbumTracks
DROP CONSTRAINT FK_AlbumTracks_Album;

ALTER TABLE dbo.AlbumTracks
ADD CONSTRAINT FK_AlbumTracks_Album
    FOREIGN KEY (album_id)
    REFERENCES dbo.Album(id)
    ON DELETE CASCADE;
