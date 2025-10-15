import { View, Text, Button } from "react-native";
import { Link } from "expo-router";

export default function Home() {

  return (
    
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
      <Text style={{ fontSize: 18 }}>Página Inicial, Olá :))</Text>

      <Link href="/segundatela" asChild>
        <Button title="Ir para o catálogo" />
      </Link>

    </View>

  );
}