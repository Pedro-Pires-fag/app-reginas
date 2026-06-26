import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: "center",
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Catálogo de Filmes",
        }}
      />

      <Stack.Screen
        name="novo"
        options={{
          title: "Novo Filme",
        }}
      />

      <Stack.Screen
        name="editar"
        options={{
          title: "Editar Filme",
        }}
      />
    </Stack>
  );
}