import React from "react";
import { useNavigate } from "react-router-dom";

const ArtistCard = ({ artist }) => {
  const navigate = useNavigate();

  
  const image = artist?.imageURL?.replace("{w}", "400").replace("{h}", "400");

  return (
    <div
      className="flex flex-col w-[250px] p-4 bg-white/5 bg-opacity-80 backdrop-blur-sm animate-slideup rounded-lg cursor-pointer"
      onClick={() => navigate(`/artists/${artist?.songId}`)}
    >
      <img
        alt="artist_img"
        src={image}
        className="w-full h-56 rounded-lg object-cover"
      />
      <p className="mt-4 font-semibold text-lg text-white truncate text-center">
        {artist?.artistName}
      </p>
    </div>
  );
};

export default ArtistCard;
