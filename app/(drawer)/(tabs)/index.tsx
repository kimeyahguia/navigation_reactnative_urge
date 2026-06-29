import { useState } from "react";
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { DOCTORS } from "../../../constants/chat-data";

export default function ChatsScreen() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const filteredDoctors = DOCTORS.filter((d) => d.lastMessage).filter((doctor) => {
    const query = search.trim().toLowerCase();
    if (!query) return true;
    return (
      doctor.name.toLowerCase().includes(query) ||
      doctor.lastMessage.toLowerCase().includes(query)
    );
  });

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color="#999" />
        <TextInput
          placeholder="Search"
          style={styles.searchInput}
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <Text style={styles.sectionLabel}>Message List</Text>

      <FlatList
        data={filteredDoctors}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No conversations found.</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() =>
              router.push({
                pathname: "/chats/[id]",
                params: { id: item.id },
              })
            }
          >
            <View style={styles.avatar} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.lastMessage} numberOfLines={1}>
                {item.lastMessage}
              </Text>
            </View>
          </TouchableOpacity>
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
    color: "#333",
    fontSize: 14,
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
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#D9D9D9",
    marginRight: 14,
  },
  name: { fontWeight: "700", fontSize: 16, marginBottom: 2 },
  lastMessage: { color: "#777", fontSize: 13 },
});