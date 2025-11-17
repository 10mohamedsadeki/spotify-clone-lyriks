import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { DetailsHeader, Error, Loader, RelatedSongs } from "../components";
import { useGetArtistDetailsQuery } from "../redux/services/shazamCore";

const ArtistDetails = () => {
  const { id: artistId } = useParams();
  const { activeSong, isPlaying } = useSelector((state) => state.player);

  const {
    data: artistData,
    isFetching: isFetchingArtistDetails,
    error,
  } = useGetArtistDetailsQuery(artistId);
console.log(artistData)
  if (isFetchingArtistDetails)
    return <Loader title="Loading artist details..." />;
  if (error) return <Error />;

  const artistInfo = artistData?.resources?.artists?.[artistId];
  const topSongs = artistInfo?.views?.["top-songs"]?.data;
  const name = artistInfo?.attributes?.name;
  const genre = artistInfo?.attributes?.genreNames?.[0];
  const coverArt = artistInfo?.attributes?.artwork?.url
    ?.replace("{w}", "600")
    ?.replace("{h}", "600");
  const bio = artistInfo?.attributes?.editorialNotes?.short;
  const externalUrl = artistInfo?.attributes?.url;

  return (
    <div className="flex flex-col text-white">
      {/* ---------- Header ---------- */}
      <DetailsHeader artistId={artistId} artistData={artistInfo} />

      {/* ---------- Artist Info ---------- */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between mt-8 mb-10 px-6 gap-8">
        {/* صورة الفنان */}
        <img
          src={coverArt}
          alt={name}
          className="w-48 h-48 rounded-full object-cover shadow-lg shadow-black border border-gray-700"
        />

        {/* معلومات الفنان */}
        <div className="flex flex-col max-w-2xl">
          <h2 className="text-3xl font-bold mb-2">{name}</h2>
          <p className="text-gray-400 text-lg mb-2">
            Genre: <span className="text-white">{genre}</span>
          </p>

          {bio && (
            <p className="text-gray-300 italic leading-relaxed mb-4">
              “{bio}”
            </p>
          )}

          {externalUrl && (
            <a
              href={externalUrl}
              target="_blank"
              rel="noreferrer"
              className="text-blue-400 hover:text-blue-300 font-semibold underline"
            >
              View on Apple Music
            </a>
          )}
        </div>
      </div>

      
    </div>
  );
};

export default ArtistDetails;
