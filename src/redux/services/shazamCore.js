import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const shazamCoreApi = createApi({
  reducerPath: "shazamCoreApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://shazam-song.p.rapidapi.com/",
    prepareHeaders: (headers) => {
      headers.set(
        "x-rapidapi-key",
       import.meta.env.VITE_SHAZAM_CORE_RAPID_API_KEY
      );
      headers.set("x-rapidapi-host", import.meta.env.VITE_SHAZAM_CORE_RAPID_API_HOST);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getTopCharts: builder.query({
      query: () => "charts/top-200?urlName=unitedstates",
    }),
    getSongDetails: builder.query({
      query: (songid) => ({
        url: `tracks/details`,
        params: { id: songid },
        headers: {
          "x-rapidapi-key":
           import.meta.env.VITE_SHAZAM_CORE_RAPID_API_KEY,
          "x-rapidapi-host": import.meta.env.VITE_SHAZAM_CORE_RAPID_API_HOST,
        },
      }),
    }),
    getArtistDetails: builder.query({
      query: (artistId) => ({
        url: "/artists/details",
        params: { id: artistId },
      }),
    }),
     getViralSongsByCountry: builder.query({
  query: (country) => ({
    url: '/charts/viral-song',
    params: { urlName: country }, // مثال: 'algeria'
  }),
}),

  }),
});

export const {
  useGetTopChartsQuery,
  useGetSongDetailsQuery,
  useGetArtistDetailsQuery,
  useGetViralSongsByCountryQuery,
} = shazamCoreApi;
