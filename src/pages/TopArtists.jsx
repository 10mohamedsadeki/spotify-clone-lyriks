import React from "react";
import { ArtistCard, Error, Loader } from "../components";
import { useGetTopChartsQuery } from "../redux/services/shazamCore";

const TopArtists = () => {
  const { data, isFetching, error } = useGetTopChartsQuery();

  if (isFetching) return <Loader title="Loading artists..." />;
  if (error) return <Error />;

  console.log("🎧 DATA FROM API:", data); // باش تشوفها في console

  return (
    <div className="flex flex-col">
      <h2 className="font-bold text-3xl text-white text-left mt-4 mb-10">
        Top Artists
      </h2>

      <div className="flex flex-wrap sm:justify-start justify-center gap-8">
        {data?.slice(0, 20).map((artist, i) => (
          <ArtistCard key={i} artist={artist} />
        ))}
      </div>
    </div>
  );
};

export default TopArtists;
