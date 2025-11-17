import { Link } from "react-router-dom";
import PlayPause from "./PlayPause";
import { playPause, setActiveSong } from "../redux/features/playerSlice";
import { useDispatch } from "react-redux";

const SongCard = ({ song, isPlaying, activeSong, i, data }) => {
  const image = song.imageURL?.replace("{w}", "400").replace("{h}", "400");
  const dispatch = useDispatch();

  const handlePauseClick = () => {
    dispatch(playPause(false));
  };

  const handlePlayClick = () => {
    dispatch(setActiveSong({ song, data, i }));
    dispatch(playPause(true));
    console.log("🎵 selected song:", song);
  };

  return (
    <div
      className={`flex flex-col w-[250px] p-4 rounded-lg cursor-pointer
        ${activeSong?.trackName === song.trackName ? "bg-purple-600/40" : "bg-white/5"}
      `}
    >
      <div className="relative w-full h-56 group">
        <div
          className={`absolute inset-0 justify-center items-center bg-gray-800/70 group-hover:flex
            ${activeSong?.trackName === song.trackName ? "flex bg-black bg-opacity-70" : "hidden"}
          `}
        >
          <PlayPause
            isPlaying={isPlaying}
            activeSong={activeSong}
            song={song}
            handlePause={handlePauseClick}
            handlePlay={handlePlayClick}
          />
        </div>

        <img alt="song_img" src={image} className="w-full h-full rounded-lg" />
      </div>

      <div className="mt-4 flex flex-col">
        <p className="font-semibold text-lg text-white truncate">
          <Link to={`/songs/${song.songId}`}>{song.trackName}</Link>
        </p>
        <p className="text-sm truncate text-gray-300 mt-1">
          <Link
            to={
              song.goToArtistElement?.[3]?.href
                ? `/artists/${song.goToArtistElement[3].href.split("/").pop()}`
                : "/top-artists"
            }
          >
            {song.artistName || "Unknown Artist"}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SongCard;
