import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import { router, useLocalSearchParams } from "expo-router";

const services = [
  {
    id: "1",
    name: "IT Helpdesk",
    shortDesc: "Technical assistance",
    fullDesc: "Support for hardware and software issues.",
    category: "IT Services",
    status: "Open",
    icon: "💻",
  },
  {
    id: "2",
    name: "Digital Library",
    shortDesc: "Online resources",
    fullDesc: "E-books, journals and research material.",
    category: "Library",
    status: "Open",
    icon: "📚",
  },
  {
    id: "3",
    name: "LMS Support",
    shortDesc: "Learning Management System",
    fullDesc: "Help for LMS login and quizzes.",
    category: "Academic",
    status: "Open",
    icon: "🖥️",
  },
  {
    id: "4",
    name: "Network Services",
    shortDesc: "Internet & WiFi",
    fullDesc: "Campus networking services.",
    category: "Network",
    status: "Closed",
    icon: "🌐",
  },
  {
    id: "5",
    name: "Lab Management",
    shortDesc: "Computer labs",
    fullDesc: "Manages lab systems and schedules.",
    category: "Laboratory",
    status: "Open",
    icon: "🧪",
  },
];

export default function ServicesScreen() {
  const params = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <FlatList
        data={services}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/ServicesDetail",
                params: {
                  serviceName: item.name,
                  fullDesc: item.fullDesc,
                  category: item.category,
                  status: item.status,

              
                },
              })
            }
          >
            <Text style={styles.title}>
              {item.icon} {item.name}
            </Text>
            <Text>{item.shortDesc}</Text>
          </Pressable>
        )}
      />

      <Pressable
        style={styles.profileBtn}
        onPress={() =>
          router.push({
            pathname: "/profile",
            params: {
              name: params.name,
              regNo: params.regNo,
              degree: params.degree,
              semester: params.semester,
              favService: "Digital Library",
            },
          })
        }
      >
        <Text style={{ color: "white" }}>Go to Profile</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {backgroundColor: "gray", flex: 1, padding: 10,alignItems: "center", justifyContent: "center" },
  card: {
    padding: 15,
    marginVertical: 8,
    backgroundColor: "lightgray",
    borderRadius: 8,
  },
  title: { fontSize: 18, fontWeight: "bold" },
  profileBtn: { width: 220,
  height: 45,
    marginTop: 10,
    backgroundColor: "blue",
    padding: 12,
    alignItems: "center",
    borderRadius: 8,
  },
});
