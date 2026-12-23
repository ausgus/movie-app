

async function request(path, { signal } = {}) {
  const params = new URLSearchParams({ path });
  const response = await fetch(`/api/movies?${params}`, { signal });


  if (!response.ok) {
    if (response.status === 404) throw new Error('해당 영화를 찾을 수 없습니다.');
    if (response.status === 401) throw new Error('영화 서비스 연결 설정을 확인하여 주십시요.');
    throw new Error('영화 정보를 불러오지 못했습니다. 잠시 후 다시 시도하여 주십시오.');
  }
  
  const data = await response.json();
  console.log(data);

  return data;
}





export async function getPopularMovies(options) {
  const data = await request('/movie/popular?language=ko-KR&page=1', options);
  return data.results;
}





export async function getMovieDetail(id, options) {
  if (!/^\d+$/.test(String(id))) throw new Error('해당 영화를 찾을 수 없습니다.');
  return request(`/movie/${id}?language=ko-KR`, options);
}





export async function getSearchedMovies(query, options) {
  const trimmed = query.trim();
  if(!trimmed) return [];

  const data = await request(
    `/search/movie?language=ko-KR&include_adult=false&query=${encodeURIComponent(trimmed)}`,
    options,
  );
  return data.results;
}




export function getPosterUrl(movie) {
  if (!movie.poster_path) return '/images/no-image.svg';
  return `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
}
