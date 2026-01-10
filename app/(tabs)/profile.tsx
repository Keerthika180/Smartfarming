import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  TextInput,
  StatusBar,
} from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function ProfileScreen() {
  const [profile, setProfile] = useState<any | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [village, setVillage] = useState("");
  const [pincode, setPincode] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const data = await AsyncStorage.getItem("user");
    if (data) {
      const u = JSON.parse(data);
      setProfile(u);
      setName(u.name || "");
      setPhone(u.phone || "");
      setAddress(u.address || "");
      setVillage(u.village || "");
      setPincode(u.pincode || "");
    }
    setLoading(false);
  };

  const saveProfile = async () => {
    const updated = { name, phone, address, village, pincode };
    await AsyncStorage.setItem("user", JSON.stringify(updated));
    setProfile(updated);
    setEditMode(false);
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#2E7D32" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.mainWrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView 
        style={styles.container} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* TOP BACKGROUND SECTION */}
        <View style={styles.headerBg}>
          <Text style={styles.headerTitle}>{editMode ? "Edit Profile" : "My Profile"}</Text>
        </View>

        <View style={styles.contentCard}>
          {/* AVATAR SECTION */}
          <View style={styles.avatarWrapper}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarLetter}>
                {name ? name.charAt(0).toUpperCase() : "F"}
              </Text>
            </View>
            {!editMode && (
              <TouchableOpacity style={styles.editFab} onPress={() => setEditMode(true)}>
                <MaterialCommunityIcons name="pencil" size={18} color="#FFF" />
              </TouchableOpacity>
            )}
          </View>

          {editMode ? (
            /* ================= EDIT MODE UI ================= */
            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Full Name</Text>
                <TextInput style={styles.input} placeholder="Enter Name" value={name} onChangeText={setName} />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Phone Number</Text>
                <TextInput style={styles.input} placeholder="Enter Phone" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Village / Area</Text>
                <TextInput style={styles.input} placeholder="Enter Village" value={village} onChangeText={setVillage} />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Full Address</Text>
                <TextInput style={[styles.input, { height: 80 }]} multiline placeholder="Enter Address" value={address} onChangeText={setAddress} />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Pincode</Text>
                <TextInput style={styles.input} placeholder="6XXXXX" keyboardType="number-pad" value={pincode} onChangeText={setPincode} />
              </View>

              <TouchableOpacity style={styles.saveBtn} onPress={saveProfile}>
                <Text style={styles.saveBtnText}>Save Changes</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setEditMode(false)} style={styles.cancelLink}>
                <Text style={styles.cancelLinkText}>Discard Changes</Text>
              </TouchableOpacity>
            </View>
          ) : (
            /* ================= VIEW MODE UI ================= */
            <View style={styles.profileInfo}>
              <Text style={styles.userName}>{profile?.name || "Farmer Name"}</Text>
              <View style={styles.badge}>
                <MaterialCommunityIcons name="check-decagram" size={14} color="#2E7D32" />
                <Text style={styles.badgeText}>Verified Farmer</Text>
              </View>

              <View style={styles.infoGrid}>
                <InfoItem icon="phone" label="Phone" value={profile?.phone} />
                <InfoItem icon="map-marker" label="Village" value={profile?.village} />
                <InfoItem icon="home-map-marker" label="Address" value={profile?.address} />
                <InfoItem icon="mailbox" label="Pincode" value={profile?.pincode} />
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Sub-component for clean info display
const InfoItem = ({ icon, label, value }: any) => (
  <View style={styles.infoItem}>
    <View style={styles.infoIconBox}>
      <MaterialCommunityIcons name={icon} size={20} color="#2E7D32" />
    </View>
    <View>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value || "Not set"}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  mainWrapper: { flex: 1, backgroundColor: "#1B5E20" },
  container: { flex: 1, backgroundColor: "#F8FAF8" },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },

  headerBg: {
    height: 160,
    backgroundColor: "#1B5E20",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: "#FFF",
    textAlign: 'center'
  },

  contentCard: {
    backgroundColor: "#FFF",
    marginHorizontal: 20,
    marginTop: -50,
    borderRadius: 30,
    padding: 20,
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 15,
  },

  avatarWrapper: {
    alignSelf: "center",
    marginTop: -65,
    position: 'relative'
  },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#E8F5E9",
    borderWidth: 5,
    borderColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarLetter: { fontSize: 40, fontWeight: "900", color: "#2E7D32" },
  editFab: {
    position: 'absolute',
    bottom: 5,
    right: 0,
    backgroundColor: '#2E7D32',
    padding: 8,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#FFF'
  },

  profileInfo: { alignItems: 'center', marginTop: 10 },
  userName: { fontSize: 22, fontWeight: "800", color: "#1A1A1A" },
  badge: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 4, 
    backgroundColor: '#E8F5E9', 
    paddingHorizontal: 10, 
    paddingVertical: 4, 
    borderRadius: 12,
    marginTop: 6 
  },
  badgeText: { fontSize: 12, fontWeight: '700', color: '#2E7D32' },

  infoGrid: { width: '100%', marginTop: 25, gap: 18 },
  infoItem: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  infoIconBox: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#F0F7F0', justifyContent: 'center', alignItems: 'center' },
  infoLabel: { fontSize: 12, color: '#888', fontWeight: '600' },
  infoValue: { fontSize: 15, color: '#333', fontWeight: '700' },

  statsRow: { 
    flexDirection: 'row', 
    marginTop: 30, 
    paddingTop: 20, 
    borderTopWidth: 1, 
    borderColor: '#F0F0F0',
    width: '100%'
  },
  statBox: { flex: 1, alignItems: 'center' },
  statNum: { fontSize: 18, fontWeight: '900', color: '#1B5E20' },
  statLabel: { fontSize: 12, color: '#888' },
  statDivider: { width: 1, height: '100%', backgroundColor: '#F0F0F0' },

  /* Form Styles */
  form: { marginTop: 20 },
  inputGroup: { marginBottom: 16 },
  inputLabel: { fontSize: 13, fontWeight: '700', color: '#444', marginBottom: 6, marginLeft: 4 },
  input: {
    backgroundColor: '#F5F7F5',
    borderRadius: 15,
    padding: 15,
    fontSize: 15,
    color: '#333',
    borderWidth: 1,
    borderColor: '#EAEAEA'
  },
  saveBtn: {
    backgroundColor: "#1B5E20",
    paddingVertical: 16,
    borderRadius: 18,
    marginTop: 20,
    elevation: 4
  },
  saveBtnText: { color: "#FFF", textAlign: "center", fontSize: 16, fontWeight: "800" },
  cancelLink: { marginTop: 15 },
  cancelLinkText: { textAlign: "center", color: "#999", fontWeight: '600' },
});