import { useEffect, useState } from "react";
import { Alert, StyleSheet, View, ActivityIndicator } from "react-native";
import { router, useLocalSearchParams } from "expo-router";

import MovieForm from "@/components/MovieForm";
import { Movie } from "@/types/Movie";
import { getMovie, updateMovie } from "@/services/storage";

export default function Editar() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarFilme();
  }, []);

  async function carregarFilme() {
    if (!id) return;

    const filme = await getMovie(id);

    if (filme) {
      setMovie(filme);
    }

    setLoading(false);
  }

  async function salvar(movieAtualizado: Movie) {
    try {
      await updateMovie(movieAtualizado);

      Alert.alert(
        "Sucesso",
        "Filme atualizado com sucesso!",
        [
          {
            text: "OK",
            onPress: () => router.back(),
          },
        ]
      );
    } catch {
      Alert.alert("Erro", "Não foi possível atualizar.");
    }
  }

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!movie) {
    return (
      <View style={styles.loading}>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MovieForm
        initial={movie}
        onSubmit={salvar}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 20,
  },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});