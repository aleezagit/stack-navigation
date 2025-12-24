import { View, Text, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function ServiceDetailScreen() {
  const params = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{params.serviceName}</Text>
      <Text>{params.fullDesc}</Text>
      <Text>Category: {params.category}</Text>
      <Text>Status: {params.status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {backgroundColor: "gray", flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold" },
});
