import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Error, Loader, SongCard } from '../components';

const Search = ({ searchTerm }) => {
  const { activeSong, isPlaying } = useSelector((state) => state.player);
  const { songsData, isFetching, error } = useSelector((state) => state.songs || {});

  // 🔍 تصفية الأغاني كلما تغيّر searchTerm
  const filteredSongs = useMemo(() => {
    if (!songsData) return [];

    return songsData
      .filter((song) =>
        song.trackName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        song.artistName?.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .slice(0, 20); // نعرض 20 فقط
  }, [songsData, searchTerm]);

  if (isFetching) return <Loader title="Loading songs..." />;
  if (error) return <Error />;

  return (
    <div className="flex flex-col">
      <h2 className="font-bold text-3xl text-white text-left mt-4 mb-10">
        Showing results for <span className="font-black">{searchTerm}</span>
      </h2>

      {filteredSongs.length === 0 ? (
        <p className="text-gray-400 text-lg">No songs found.</p>
      ) : (
        <div className="flex flex-wrap sm:justify-start justify-center gap-8">
          {filteredSongs.map((song, i) => (
            <SongCard
              key={song.songId || i}
              song={song}
              isPlaying={isPlaying}
              activeSong={activeSong}
              data={filteredSongs}
              i={i}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Search;
