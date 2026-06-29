import { useState } from "react";
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { DOCTORS } from "../../../constants/chat-data";

export default function PeopleScreen() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const filteredDoctors = DOCTORS.filter((doctor) => {
    const query = search.trim().toLowerCase();
    if (!query) return true;
    return (
      doctor.name.toLowerCase().includes(query) ||
      doctor.specialization.toLowerCase().includes(query)
    );
  });

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color="#999" />
        <TextInput
          placeholder="Search people or specialization"
          style={styles.searchInput}
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <Text style={styles.sectionLabel}>ACTIVE NOW ({filteredDoctors.length})</Text>

      <FlatList
        data={filteredDoctors}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No doctors found.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.avatarWrapper}>
              <View style={styles.avatar} />
              {item.isOnline && <View style={styles.onlineDot} />}
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.specialization}>{item.specialization}</Text>
            </View>

            <TouchableOpacity
              onPress={() =>
                router.push({
                  pathname: "/chats/[id]",
                  params: { id: item.id },
                })
              }
            >
              <Ionicons name="chatbubble-ellipses-outline" size={26} color="#2F80FF" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0F0F0",
    borderRadius: 24,
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  searchInput: { marginLeft: 8, flex: 1, fontSize: 15 },
  sectionLabel: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    color: "#888",
    fontSize: 13,
    fontWeight: "600",
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    marginTop: 24,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },
  avatarWrapper: { marginRight: 14 },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: "#D9D9D9" },
  onlineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#3CD856",
    position: "absolute",
    bottom: 0,
    right: 0,
    borderWidth: 2,
    borderColor: "#fff",
  },
  name: { fontWeight: "700", fontSize: 16, marginBottom: 2 },
  specialization: { color: "#777", fontSize: 13 },
});