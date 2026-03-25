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
