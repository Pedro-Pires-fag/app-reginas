import { View, TouchableOpacity, Text, StyleSheet } from "react-native";

interface Props {
  selected: string;
  onSelect: (status: string) => void;
}

const options = ["Todos", "Assistido", "Quero ver"];

export default function Filter({
  selected,
  onSelect,
}: Props) {
  return (
    <View style={styles.container}>
      {options.map((item) => (
        <TouchableOpacity
          key={item}
          style={[
            styles.button,
            selected === item && styles.selected,
          ]}
          onPress={() => onSelect(item)}
        >
          <Text
            style={{
              color: selected === item ? "#fff" : "#000",
              fontWeight: "bold",
            }}
          >
            {item}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 15,
  },

  button: {
    flex: 1,
    backgroundColor: "#ddd",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 3,
  },

  selected: {
    backgroundColor: "#2563eb",
  },
});