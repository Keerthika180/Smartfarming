import { useRouter } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const categories = [
  { name: "Land Preparation", icon: "tractor", desc: "Ploughing, tilling & soil prep", color: "#E8F5E9", iconColor: "#2E7D32" },
  { name: "Sowing & Planting", icon: "seed-outline", desc: "Seed drills & planters", color: "#E3F2FD", iconColor: "#1565C0" },
  { name: "Irrigation", icon: "water-pump", desc: "Water supply equipment", color: "#E1F5FE", iconColor: "#0288D1" },
  { name: "Harvesting", icon: "wheat", desc: "Harvesters & cutters", color: "#FFF3E0", iconColor: "#EF6C00" },
  { name: "Post Harvest", icon: "silo", desc: "Cleaning & storage tools", color: "#F3E5F5", iconColor: "#7B1FA2" },
];

export default function EquipmentScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      
      {/* HEADER SECTION */}
      <View style={styles.headerContainer}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <MaterialCommunityIcons name="chevron-left" size={28} color="#1B5E20" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Machine Categories</Text>
          <View style={{ width: 45 }} /> 
        </View>
        <Text style={styles.headerSub}>Choose a category to see available machines nearby</Text>
      </View>

      <ScrollView 
        style={styles.container} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {/* LIST SECTION */}
        <View style={styles.list}>
          {categories.map((item) => (
            <TouchableOpacity
              key={item.name}
              activeOpacity={0.7}
              style={styles.card}
              onPress={() =>
                router.push({
                  pathname: "/category",
                  params: { category: item.name },
                })
              }
            >
              {/* Left Side: Icon with subtle background */}
              <View style={[styles.iconBox, { backgroundColor: item.color }]}>
                <MaterialCommunityIcons name={item.icon as any} size={30} color={item.iconColor} />
              </View>

              {/* Middle: Text Info */}
              <View style={styles.textBox}>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.cardDesc}>{item.desc}</Text>
              </View>

              {/* Right Side: Arrow Action */}
              <View style={styles.arrowBox}>
                <MaterialCommunityIcons name="chevron-right" size={22} color="#CCC" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* BOTTOM NOTE */}
        <View style={styles.footerNote}>
          <Text style={styles.footerText}>Showing active owners in your region</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  container: { flex: 1, paddingHorizontal: 20 },

  headerContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  backBtn: {
    padding: 5,
    marginLeft: -10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#1B5E20",
  },
  headerSub: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
    marginTop: 5,
  },

  list: { marginTop: 10 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    // Soft shadow
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  iconBox: {
    width: 60,
    height: 60,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  textBox: { flex: 1 },
  cardTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#1A1A1A",
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 13,
    color: "#777",
    lineHeight: 18,
  },
  arrowBox: {
    marginLeft: 10,
  },
  footerNote: {
    alignItems: 'center',
    marginTop: 10,
  },
  footerText: {
    fontSize: 12,
    color: "#AAA",
    fontWeight: "500",
  }
});