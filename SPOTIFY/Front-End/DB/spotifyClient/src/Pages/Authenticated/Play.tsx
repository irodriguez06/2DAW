import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import type { AddHistory } from "../../APIManagment/History/Interfaces/HistoryCreate";
import type { GETTrack } from "../../APIManagment/Tracks/Interfaces/Track";
import Reproduint from "../../Components/Reproduint/reproduint";
import ListSongs from "../../Components/Songs/ListSongs";
import SongCard from "../../Components/Songs/SongCard";
import type { TrackView } from "../../Components/Songs/Types/TrackView";
import { ENV } from "../../Config/env";
import { getUser } from "../../Config/user";

type LikeAction = 1 | -1;

interface TrackLikeTotal {
  totalLikes: number;
  lastAction: LikeAction | null;
}

const Play = () => {
  const navigate = useNavigate();

  const [tracks, setTracks] = useState<GETTrack[]>([]);
  const [track, setTrack] = useState<TrackView | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  async function carregarDadesTrack(): Promise<void> {
    const resposta: Response = await fetch(`${ENV.API_BASE_URL}/tracks`);
    const listTrack: GETTrack[] = await resposta.json() as GETTrack[];
    setTracks(listTrack);
  }

  async function seleccionarTrack(selectedTrack: GETTrack): Promise<boolean> {
    const resposta: Response = await fetch(
      `${ENV.API_BASE_URL}/likes/track/${selectedTrack.id}`
    );
    if (!resposta.ok) {
      return false;
    }

    const likeTotal: TrackLikeTotal = await resposta.json() as TrackLikeTotal;
    const isLiked = likeTotal.lastAction === 1;
    setTrack({
      ...selectedTrack,
      reproduccions: 0,
      likes: {
        like: isLiked,
        totalLikes: isLiked ? 1 : 0
      }
    });
    return true;
  }

  useEffect(
    () => {
      void carregarDadesTrack();
    }, []);


  async function registrarHistorico(selectedTrack: { id: string }): Promise<void> {
    const newHistory: AddHistory = {
      user: getUser(),
      track: selectedTrack.id
    }

    const response: Response = await fetch(
      `${ENV.API_BASE_URL}/histories`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newHistory)
      })

    if (!response.ok) {
      return;
    }

    setTrack((prev) => prev === null || prev.id !== selectedTrack.id
      ? prev
      : { ...prev, reproduccions: prev.reproduccions + 1 }
    );
  }

  function handlePlay() {
    if (track === null) {
      return;
    }

    void registrarHistorico(track);
    setIsPlaying(true);
    void audioRef.current?.play();
  }

  function stopPlaying() {
    setIsPlaying(false);
  }

  function handleClickRandom() {
    if (tracks.length === 0) {
      return;
    }

    const randomTrack = tracks[Math.floor(Math.random() * tracks.length)];
    void play(randomTrack);
  }

  async function gestionarLikes(): Promise<void> {
    if (track === null) {
      return;
    }

    const likeValue: LikeAction = track.likes.like ? -1 : 1;
    const response: Response = await fetch(`${ENV.API_BASE_URL}/likes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        track: track.id,
        like: likeValue
      })
    });

    if (!response.ok) {
      return;
    }

    setTrack((prev) => prev === null || prev.id !== track.id
      ? prev
      : {
        ...prev,
        likes: {
          like: likeValue === 1,
          totalLikes: likeValue === 1 ? 1 : 0
        }
      }
    );
  }

  function afegirAPlaylist() {
    if (track !== null) {
      navigate(`/AddToPlaylist/${track.id}`);
    }
  }

  function gestionarReset() {
    // setTrack((prev) => prev === null
    //   ? prev
    //   : { ...prev, reproduccions: 0 }
    // );
  }

  async function play(selectedTrack: GETTrack): Promise<void> {
    const trackLoaded = await seleccionarTrack(selectedTrack);
    if (trackLoaded) {
      await registrarHistorico(selectedTrack);
      setIsPlaying(true);
    }
  }

  return (
    <>
      <main>
        {
          tracks.length > 0 ?
            <section className="tracks-panel">
              <h2>Tracks</h2>
              <table>
                <thead>
                  <tr>
                    <th>Cançó</th>
                    <th>Artista</th>
                    <th>Durada</th>
                    <th>Reproducció</th>
                  </tr>
                </thead>
                <tbody>
                  <ListSongs
                    tracks={tracks}
                    play={play}
                  />
                </tbody>
              </table>
            </section>
            : <p>
              No track available
            </p>
        }
        {track !== null && (
          <section>
            <SongCard
              trackInfo={track}
              play={handlePlay}
              like={gestionarLikes}
              reset={gestionarReset}
              addToPlaylist={afegirAPlaylist}
            />
          </section>
        )}
        <p><button type="button" onClick={handleClickRandom}>Random</button></p>
        <Reproduint
          playingTrackTitle={isPlaying && track !== null ? track.title : null}
          stop={stopPlaying}
          isPlaying={isPlaying}
          audioUrl={track?.audio_file
            ? `${ENV.API_BASE_URL}/track_audios/${encodeURIComponent(track.audio_file)}`
            : null}
          audioRef={audioRef}
        />
      </main>
    </>
  );
};

export default Play;