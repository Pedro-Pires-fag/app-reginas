import { Alert, StyleSheet, View } from "react-native";
import { router } from "expo-router";

import MovieForm from "@/components/MovieForm";
import { Movie } from "@/types/Movie";
import { addMovie } from "@/services/storage";

export default function Novo() {
  async function salvar(movie: Movie) {
    try {
      await addMovie(movie);

      Alert.alert(
        "Sucesso",
        "Filme cadastrado com sucesso!",
        [
          {
            text: "OK",
            onPress: () => router.back(),
          },
        ]
      );
    } catch {
      Alert.alert("Erro", "Não foi possível salvar o filme.");
    }
  }

  return (
    <View style={styles.container}>
      <MovieForm onSubmit={salvar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 20,
  },
});