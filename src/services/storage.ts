import AsyncStorage from "@react-native-async-storage/async-storage";
import { Movie } from "../types/Movie";

const KEY = "@movies";

export async function getMovies(): Promise<Movie[]> {
  const data = await AsyncStorage.getItem(KEY);

  if (!data) return [];

  return JSON.parse(data);
}

export async function saveMovies(movies: Movie[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(movies));
}

export async function addMovie(movie: Movie) {
  const movies = await getMovies();

  movies.push(movie);

  await saveMovies(movies);
}

export async function deleteMovie(id: string) {
  const movies = await getMovies();

  const updated = movies.filter((m) => m.id !== id);

  await saveMovies(updated);
}

export async function updateMovie(movie: Movie) {
  const movies = await getMovies();

  const updated = movies.map((m) =>
    m.id === movie.id ? movie : m
  );

  await saveMovies(updated);
}

export async function getMovie(id: string) {
  const movies = await getMovies();

  return movies.find((m) => m.id === id);
}