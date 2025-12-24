import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>Aleeza Ejaz</Text>
      <Text>L1S23BSSE0002</Text>
      <Text>BSc Software Engineering</Text>

      <Pressable
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: "/Services",
            params: {
              name: "Aleeza Ejaz",
              regNo: "L1S23BSSE0002",
              degree: "BSc Software Engineering",
              semester: "6",
            },
          })
        }
      >
        <Text style={styles.buttonText}>View Campus Services</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "gray", flex: 1, alignItems: "center", justifyContent: "center" },
  name: { fontSize: 22, fontWeight: "bold" },
  button: { width: 220,
  height: 45,
    marginTop: 20,
    backgroundColor: "blue",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "white" },
});
