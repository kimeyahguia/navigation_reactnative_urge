import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

const PROFILE_ROWS = [
  { label: "Active Status", value: "On", dotColor: "#3FBFC1" },
  { label: "Username", value: "m.me/johndoe", dotColor: "#2F80FF" },
];

const PREFERENCE_ROWS = [
  { label: "Notifications & Sounds", value: "On", dotColor: "#E53935" },
  { label: "Dark Mode", value: "System", dotColor: "#222" },
  { label: "Data Saver", value: "Off", dotColor: "#3CD856" },
];

const LEGAL_ROWS = [
  { label: "Account Settings", value: "", dotColor: "#BDBDBD" },
  { label: "Report Technical Problem", value: "", dotColor: "#FB8C00" },
  { label: "Legal & Policies", value: "", dotColor: "#BDBDBD" },
];

function SettingsRow({
  label,
  value,
  dotColor,
}: {
  label: string;
  value: string;
  dotColor: string;
}) {
  return (
    <TouchableOpacity style={styles.row}>
      <View style={[styles.dot, { backgroundColor: dotColor }]} />
      <Text style={styles.rowLabel}>{label}</Text>
      <View style={{ flex: 1 }} />
      {value ? <Text style={styles.rowValue}>{value}</Text> : null}
      <Text style={styles.chevron}>›</Text>
    </TouchableOpacity>
  );
}

export default function SettingsScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>JM</Text>
        </View>
        <Text style={styles.profileName}>Jason Magsino</Text>
        <TouchableOpacity>
          <Text style={styles.editProfile}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>PROFILE</Text>
      <View style={styles.card}>
        {PROFILE_ROWS.map((row) => (
          <SettingsRow key={row.label} {...row} />
        ))}
      </View>

      <Text style={styles.sectionTitle}>PREFERENCES</Text>
      <View style={styles.card}>
        {PREFERENCE_ROWS.map((row) => (
          <SettingsRow key={row.label} {...row} />
        ))}
      </View>

      <Text style={styles.sectionTitle}>ACCOUNT & LEGAL</Text>
      <View style={styles.card}>
        {LEGAL_ROWS.map((row) => (
          <SettingsRow key={row.label} {...row} />
        ))}
      </View>

      <TouchableOpacity style={styles.backLink} onPress={() => router.push("/(drawer)/(tabs)")}>
        <Text style={styles.backLinkText}>‹  Back to Chats</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  profileHeader: { alignItems: "center", paddingVertical: 24 },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#2F80FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  avatarText: { color: "#fff", fontSize: 30, fontWeight: "700" },
  profileName: { fontSize: 20, fontWeight: "700" },
  editProfile: { color: "#777", marginTop: 4 },
  sectionTitle: {
    marginLeft: 16,
    marginTop: 18,
    marginBottom: 6,
    color: "#888",
    fontSize: 13,
    fontWeight: "600",
  },
  card: { backgroundColor: "#F5F5F5", marginHorizontal: 12, borderRadius: 12 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: "#E8E8E8",
  },
  dot: { width: 26, height: 26, borderRadius: 13, marginRight: 12 },
  rowLabel: { fontSize: 15.5, color: "#111" },
  rowValue: { color: "#999", marginRight: 6 },
  chevron: { color: "#BBB", fontSize: 20 },
  backLink: { alignItems: "center", marginVertical: 24 },
  backLinkText: { color: "#2F80FF", fontWeight: "600" },
});