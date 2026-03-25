const createSvgDataUrl = (width, height, title, accent, subtitle) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#0f0f10" />
          <stop offset="100%" stop-color="${accent}" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#bg)" />
      <rect x="24" y="24" width="${width - 48}" height="${height - 48}" rx="24" fill="rgba(0,0,0,0.22)" stroke="rgba(255,255,255,0.12)" />
      <text x="50%" y="44%" text-anchor="middle" fill="#ffffff" font-size="${Math.max(
        28,
        Math.floor(width / 12)
      )}" font-family="Arial, Helvetica, sans-serif" font-weight="700">${title}</text>
      <text x="50%" y="56%" text-anchor="middle" fill="rgba(255,255,255,0.82)" font-size="${Math.max(
        16,
        Math.floor(width / 28)
      )}" font-family="Arial, Helvetica, sans-serif">${subtitle}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const makePoster = (title) => createSvgDataUrl(500, 750, title, '#8b0000', 'D.flix');

const makeBackdrop = (title) =>
  createSvgDataUrl(1280, 720, title, '#222b45', 'Only on D.flix');

const createMovie = (id, title, overview, extra = {}) => ({
  id,
  title,
  name: title,
  overview,
  poster_path: makePoster(title),
  backdrop_path: makeBackdrop(title),
  release_date: extra.release_date || '2025-01-01',
  first_air_date: extra.first_air_date || extra.release_date || '2025-01-01',
  vote_average: extra.vote_average || 8.1,
});

const library = [
  createMovie(1, 'Red Horizon', 'A former agent uncovers a conspiracy hidden inside a global streaming empire.', { release_date: '2024-05-17', vote_average: 8.4 }),
  createMovie(2, 'Midnight District', 'A detective follows cryptic broadcasts through a city that never fully sleeps.', { release_date: '2023-11-08', vote_average: 7.9 }),
  createMovie(3, 'Signal 9', 'A rescue team answers one final distress call from beyond the edge of mapped space.', { release_date: '2025-02-14', vote_average: 8.6 }),
  createMovie(4, 'Echo Valley', 'A family returns home to a mountain town where memories seem to speak back.', { release_date: '2022-09-21', vote_average: 7.7 }),
  createMovie(5, 'Black Tides', 'Smugglers, storms, and a vanished cargo route collide off a lawless coast.', { release_date: '2024-07-30', vote_average: 8.2 }),
  createMovie(6, 'Velvet Run', 'A getaway driver gets one chance to disappear before the city closes in.', { release_date: '2023-03-10', vote_average: 7.8 }),
  createMovie(7, 'Laugh Track', 'A washed-up comic finds unexpected fame when his rehearsal tapes leak online.', { release_date: '2024-01-05', vote_average: 7.5 }),
  createMovie(8, 'Haunted Static', 'An abandoned radio tower starts airing messages that predict the next victim.', { release_date: '2025-10-22', vote_average: 8.0 }),
  createMovie(9, 'Paper Hearts', 'Two strangers keep meeting through lost letters delivered years too late.', { release_date: '2023-02-09', vote_average: 7.6 }),
  createMovie(10, 'Last Light', 'A remote research station races to reboot power before winter erases them.', { release_date: '2024-12-01', vote_average: 8.3 }),
  createMovie(11, 'Deep Frame', 'A documentarian discovers the footage she is editing has started changing itself.', { release_date: '2022-06-18', vote_average: 7.4 }),
  createMovie(12, 'Neon Verdict', 'A rookie lawyer takes on a tech giant that can predict jury behavior.', { release_date: '2025-04-03', vote_average: 8.5 }),
];

export const mockCategories = {
  fetchNetflixOriginals: library.slice(0, 6),
  fetchTrending: library.slice(2, 10),
  fetchTopRated: [...library].sort((a, b) => b.vote_average - a.vote_average).slice(0, 8),
  fetchActionMovies: [library[0], library[2], library[4], library[5], library[9], library[11]],
  fetchComedyMovies: [library[6], library[1], library[8], library[10]],
  fetchHorrorMovies: [library[7], library[3], library[10], library[4]],
  fetchRomanceMovies: [library[8], library[3], library[6], library[9]],
  fetchDocumentaries: [library[10], library[1], library[11], library[2]],
};
