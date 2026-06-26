import { useCallback, useState } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Text,
} from "react-native";
import { router, useFocusEffect } from "expo-router";

import MovieCard from "@/components/MovieCard";
import Filter from "@/components/Filter";

import { Movie } from "@/types/Movie";
import { deleteMovie, getMovies } from "@/services/storage";

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [filter, setFilter] = useState("Todos");

  async function loadMovies() {
    const data = await getMovies();
    setMovies(data);
  }

  useFocusEffect(
    useCallback(() => {
      loadMovies();
    }, [])
  );

  async function removeMovie(id: string) {
    Alert.alert(
      "Excluir filme",
      "Deseja realmente excluir?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            await deleteMovie(id);
            loadMovies();
          },
        },
      ]
    );
  }

  const filteredMovies =
    filter === "Todos"
      ? movies
      : movies.filter((m) => m.status === filter);

  return (
    <View style={styles.container}>
      <Filter
        selected={filter}
        onSelect={setFilter}
      />

      <FlatList
        data={filteredMovies}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Nenhum filme cadastrado.
          </Text>
        }
        renderItem={({ item }) => (
          <MovieCard
            movie={item}
            onDelete={() => removeMovie(item.id)}
            onEdit={() =>
              router.push({
                pathname: "/editar",
                params: { id: item.id },
              })
            }
          />
        )}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push("/novo")}
      >
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f2f2f2",
  },

  empty: {
    marginTop: 60,
    textAlign: "center",
    fontSize: 18,
    color: "#777",
  },

  fab: {
    position: "absolute",
    right: 20,
    bottom: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  fabText: {
    color: "#fff",
    fontSize: 32,
    marginTop: -2,
  },
});