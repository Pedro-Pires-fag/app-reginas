import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Movie } from "../types/Movie";

interface Props {
  movie: Movie;
  onEdit: () => void;
  onDelete: () => void;
}

export default function MovieCard({
  movie,
  onEdit,
  onDelete,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{movie.titulo}</Text>

      <Text>🎭 {movie.genero}</Text>

      <Text>📅 {movie.ano}</Text>

      <Text>⭐ {movie.nota}/5</Text>

      <Text
        style={{
          color: movie.status === "Assistido" ? "#16a34a" : "#f59e0b",
          fontWeight: "bold",
          marginTop: 5,
        }}
      >
        {movie.status}
      </Text>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#2563eb" }]}
          onPress={onEdit}
        >
          <Text style={styles.buttonText}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#dc2626" }]}
          onPress={onDelete}
        >
          <Text style={styles.buttonText}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    marginVertical: 8,
    padding: 15,
    borderRadius: 12,
    elevation: 3,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

  button: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    marginHorizontal: 4,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});