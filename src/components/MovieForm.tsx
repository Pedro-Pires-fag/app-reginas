import { useState } from "react";
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  TouchableOpacity,
  Text,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Movie } from "../types/Movie";

interface Props {
  initial?: Movie;
  onSubmit: (movie: Movie) => void;
}

export default function MovieForm({ initial, onSubmit }: Props) {
  const [titulo, setTitulo] = useState(initial?.titulo || "");
  const [genero, setGenero] = useState(initial?.genero || "");
  const [ano, setAno] = useState(initial?.ano || "");
  const [nota, setNota] = useState(String(initial?.nota ?? 0));

  const [status, setStatus] = useState<"Assistido" | "Quero ver">(
    initial?.status || "Quero ver",
  );

  function salvar() {
    const tituloLimpo = titulo.trim();
    const generoLimpo = genero.trim();
    const anoLimpo = ano.replace(/\D/g, "").trim();
    const notaLimpa = nota.trim();

    if (!tituloLimpo) {
      alert("Informe o título.");
      return;
    }

    if (!generoLimpo) {
      alert("Informe o gênero.");
      return;
    }

    if (!anoLimpo) {
      alert("Informe o ano.");
      return;
    }

    const anoNumero = Number(anoLimpo);
    const anoAtual = new Date().getFullYear();

    if (isNaN(anoNumero) || anoNumero < 1888 || anoNumero > anoAtual + 1) {
      alert("Informe um ano válido.");
      return;
    }

    if (!notaLimpa) {
      alert("Informe a nota.");
      return;
    }

    const notaNumero = Number(notaLimpa);

    if (isNaN(notaNumero) || notaNumero < 0 || notaNumero > 5) {
      alert("A nota deve ser entre 0 e 5.");
      return;
    }

    onSubmit({
      id: initial?.id || Date.now().toString(),
      titulo: tituloLimpo,
      genero: generoLimpo,
      ano: String(anoNumero),
      nota: notaNumero,
      status,
    });
  }

  return (
    <View>
      <TextInput
        style={styles.input}
        placeholder="Título"
        value={titulo}
        onChangeText={setTitulo}
      />

      <Text style={styles.label}>Gênero</Text>

      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={genero}
          onValueChange={(itemValue) => setGenero(itemValue)}
        >
          <Picker.Item label="Selecione um gênero..." value="" />
          <Picker.Item label="Ação" value="Ação" />
          <Picker.Item label="Comédia" value="Comédia" />
          <Picker.Item label="Drama" value="Drama" />
          <Picker.Item label="Terror" value="Terror" />
          <Picker.Item label="Romance" value="Romance" />
          <Picker.Item label="Ficção" value="Ficção" />
          <Picker.Item label="Animação" value="Animação" />
        </Picker>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Ano (ex: 2024)"
        keyboardType="numeric"
        maxLength={4}
        value={ano}
        onChangeText={(text) => {
          const onlyNumbers = text.replace(/\D/g, "");
          setAno(onlyNumbers);
        }}
      />

      <TextInput
        style={styles.input}
        placeholder="Nota (0 a 5)"
        keyboardType="numeric"
        value={nota}
        onChangeText={(text) => {
          const cleaned = text.replace(/[^0-9.]/g, "");

          if (Number(cleaned) > 5) return;

          setNota(cleaned);
        }}
        maxLength={3}
      />

      <Text style={styles.label}>Status</Text>

      <View style={styles.statusContainer}>
        <TouchableOpacity
          style={[
            styles.statusButton,
            status === "Assistido" && styles.selected,
          ]}
          onPress={() => setStatus("Assistido")}
        >
          <Text style={styles.statusText}>Assistido</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.statusButton,
            status === "Quero ver" && styles.selected,
          ]}
          onPress={() => setStatus("Quero ver")}
        >
          <Text style={styles.statusText}>Quero ver</Text>
        </TouchableOpacity>
      </View>

      <Button title="Salvar" onPress={salvar} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },

  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },

  statusContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },

  statusButton: {
    flex: 1,
    backgroundColor: "#ddd",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 5,
  },

  selected: {
    backgroundColor: "#2563eb",
  },

  statusText: {
    color: "#fff",
    fontWeight: "bold",
  },

  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 12,
    overflow: "hidden",
  },
});