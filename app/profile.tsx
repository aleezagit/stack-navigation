import { View, Text, StyleSheet, Pressable } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { router } from "expo-router";

export default function ProfileScreen() {
  const params = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Profile</Text>

      <Text>My Name is  {params.name}</Text>
      <Text>My Registration No is  {params.regNo}</Text>
      <Text>I'm doing  {params.degree}</Text>
      <Text>My Semester is {params.semester}</Text>
      <Text>My Favorite Service is {params.favService}</Text>
      <Pressable
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: "/",
          
          })
        }
      >
        <Text style={{ color: "white" }}>Back to Home</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {backgroundColor: "gray", flex: 1, padding: 20, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  button:{   width: 220,
  height: 45,  marginTop: 20,
    backgroundColor: "blue",
    padding: 12,
    borderRadius: 8, 
alignItems: "center",},
});
