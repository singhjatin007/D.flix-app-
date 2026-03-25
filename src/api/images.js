const buildFallbackSvg = (title, variant = 'poster') => {
  const isBanner = variant === 'banner';
  const width = isBanner ? 1280 : 500;
  const height = isBanner ? 720 : 750;
  const accent = isBanner ? '#1c2e4a' : '#7f0912';
  const subtitle = isBanner ? 'Featured on D.flix' : 'D.flix';
  const safeTitle = (title || 'D.flix')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#0b0c10"/>
          <stop offset="100%" stop-color="${accent}"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#bg)"/>
      <rect x="24" y="24" width="${width - 48}" height="${height - 48}" rx="24" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
      <text x="50%" y="46%" text-anchor="middle" fill="#ffffff" font-size="${isBanner ? 74 : 42}" font-family="Arial, Helvetica, sans-serif" font-weight="700">${safeTitle}</text>
      <text x="50%" y="58%" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="${isBanner ? 28 : 22}" font-family="Arial, Helvetica, sans-serif">${subtitle}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const getFallbackImage = (title, variant = 'poster') => buildFallbackSvg(title, variant);

export const getImageUrl = (path, size = 'w500') => {
  if (!path) {
    return '';
  }

  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('data:image/')
  ) {
    return path;
  }

  return `https://image.tmdb.org/t/p/${size}${path}`;
};
