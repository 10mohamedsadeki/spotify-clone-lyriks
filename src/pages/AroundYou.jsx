import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Error, Loader, SongCard } from '../components';
import { useGetViralSongsByCountryQuery } from '../redux/services/shazamCore';

const CountryTracks = () => {
  const [country, setCountry] = useState(''); // مثل "algeria"
  const [countryCode, setCountryCode] = useState(''); // مثل "DZ"
  const [loading, setLoading] = useState(true);
  const { activeSong, isPlaying } = useSelector((state) => state.player);

  // 🧭 جلب البلد تلقائياً من IP (مرّة واحدة)
  useEffect(() => {
    const fetchCountry = async () => {
      try {
        const res = await fetch(
          `https://geo.ipify.org/api/v2/country?apiKey=${import.meta.env.VITE_GEO_API_KEY}`
        );
        const data = await res.json();
        const code = data?.location?.country;
        setCountryCode(code);

        // 🗺️ تحويل كود البلد إلى اسم مستخدم في الـ API
        const mapping = {
          DZ: 'algeria',
          FR: 'france',
          US: 'united-states',
          MA: 'morocco',
          EG: 'egypt',
          TN: 'tunisia',
        };
        setCountry(mapping[code] || 'world');
      } catch (err) {
        console.error('Geo API Error:', err);
        setCountry('world');
      } finally {
        setLoading(false);
      }
    };

    fetchCountry();
  }, []);

  // 🎵 استدعاء الأغاني الفيرال حسب البلد
  const { data, isFetching, error } = useGetViralSongsByCountryQuery(country, { skip: !country });

  if (loading || isFetching) return <Loader title="Loading viral songs around you..." />;
  if (error) return <Error />;

  return (
    <div className="flex flex-col">
      <h2 className="font-bold text-3xl text-white text-left mt-4 mb-10">
        Viral Songs in <span className="font-black">{countryCode || country}</span>
      </h2>

      <div className="flex flex-wrap sm:justify-start justify-center gap-8">
        {data?.length > 0 ? (
          data.map((song, i) => (
            <SongCard
              key={song.songId || i}
              song={song}
              isPlaying={isPlaying}
              activeSong={activeSong}
              data={data}
              i={i}
            />
          ))
        ) : (
          <p className="text-gray-400 text-lg">No viral songs found in your country 😕</p>
        )}
      </div>
    </div>
  );
};

export default CountryTracks;
