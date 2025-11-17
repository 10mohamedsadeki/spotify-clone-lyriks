import React from "react";
import { useParams } from "react-router-dom";
import { useGetSongDetailsQuery } from "../redux/services/shazamCore";
import { Loader, Error, DetailsHeader } from "../components";

const SongDetails = () => {
  const { songid } = useParams();
  const { data, isFetching, error } = useGetSongDetailsQuery(songid);

  console.log("🎵 Full song data:", data);

  if (isFetching) return <Loader title="Loading song details..." />;
  if (error) return <Error />;

  // ✅ نحاول نجيب التفاصيل من resources["shazam-songs"]
  const songObj = data?.resources?.["shazam-songs"];
  const track = songObj ? Object.values(songObj)[0]?.attributes : null;

  const album = Object.values(data?.resources?.albums || {})[0]?.attributes;
  const artists = Object.values(data?.resources?.artists || {}).map(
    (a) => a.attributes.name
  );

  if (!track) {
    return (
      <div className="text-gray-400 text-center mt-10">
        Could not find song details.
      </div>
    );
  }

 
  const coverArt = track?.images?.coverArtHq || track?.images?.coverArt;
  const title = track?.title || "Unknown Title";
  const artist = track?.artist || "Unknown Artist";
  const genre = track?.genres?.primary || "Unknown Genre";
  const label = track?.label || "Unknown Label";
  const isExplicit = track?.explicit ? "Yes" : "No";
  const preview = track?.streaming?.preview;
  const listenLink = track?.streaming?.store || track?.webUrl;

  return (
    <div className="flex flex-col px-6 pb-10 text-white">
      
      <DetailsHeader
        songData={{
          title,
          artistName: artist,
          coverArt,
          genre,
        }}
      />

    
      <div className="mt-8">
        <h2 className="text-4xl font-bold">{title}</h2>
        <p className="text-lg text-gray-400 mt-1">{artist}</p>

        <div className="flex flex-wrap gap-4 mt-4 text-gray-300">
          <span>🎧 Genre: {genre}</span>
          {album?.name && <span>💿 Album: {album.name}</span>}
          <span>🏷️ Label: {label}</span>
          <span>🔞 Explicit: {isExplicit}</span>
        </div>

       
      </div>

     
      {artists.length > 0 && (
        <div className="mt-10">
          <h3 className="text-2xl font-semibold mb-3">Artists</h3>
          <ul className="list-disc ml-6 text-gray-400">
            {artists.map((artistName, idx) => (
              <li key={idx}>{artistName}</li>
            ))}
          </ul>
        </div>
      )}

      
      <div className="mt-10">
        <h3 className="text-2xl font-semibold mb-3">Lyrics</h3>
        <p className="text-gray-400 italic">
          Lyrics not available for this song yet.
        </p>
      </div>
    </div>
  );
};

export default SongDetails;
