import React from "react";
import SongBar from "./SongBar";

const RelatedSongs = ({ data, artistId, isPlaying, activeSong, handlePauseClick, handlePlayClick }) => {
  const songsArray = data ? Object.values(data) : []; // نحولو من object إلى array

  return (
    <div className="flex flex-col">
      <h1 className="font-bold text-3xl text-white mb-4">Top Songs:</h1>

      <div className="w-full flex flex-col">
        {songsArray.length > 0 ? (
          songsArray.map((song, i) => (
            <SongBar
              key={`${artistId}-${song.id || i}`}
              song={song}
              i={i}
              artistId={artistId}
              isPlaying={isPlaying}
              activeSong={activeSong}
              handlePauseClick={handlePauseClick}
              handlePlayClick={handlePlayClick}
            />
          ))
        ) : (
          <p className="text-gray-400">No top songs available.</p>
        )}
      </div>
    </div>
  );
};

export default RelatedSongs;
