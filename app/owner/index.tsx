import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function OwnerDashboard() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* 1. SCROLLABLE CONTENT */}
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>Hello👋</Text>
            <Text style={styles.title}>Your Farm Business</Text>
          </View>

          <TouchableOpacity style={styles.profileBtn}>
            <MaterialCommunityIcons
              name="bell-outline"
              size={24}
              color="#1B5E20"
            />
          </TouchableOpacity>
        </View>

        {/* Earnings Card */}
        <LinearGradient
          colors={["#2E7D32", "#1B5E20"]}
          style={styles.mainStatsCard}
        >
          <Text style={styles.mainStatLabel}>Total Earnings</Text>
          <Text style={styles.mainStatValue}>₹18,000</Text>

          <View style={styles.divider} />

          <View style={styles.miniStatsRow}>
            <View>
              <Text style={styles.miniStatValue}>4.8</Text>
              <Text style={styles.miniStatLabel}>Rating</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Section Title */}
        <Text style={styles.sectionTitle}>Management Console</Text>

        {/* List Style Menu (Ippo Grid-ku badhula List Style-la kuduthuruken, adhuvum settings illama neat-ah irukkum) */}
        <View style={styles.listContainer}>
          <MenuListItem
            title="Add New Equipment"
            sub="List a new tool for rental"
            icon="plus-circle"
            color="#E8F5E9"
            iconColor="#2E7D32"
            onPress={() => router.push("/owner/add-equipment")}
          />

          <MenuListItem
            title="My Equipments"
            sub="Manage and edit your listings"
            icon="tractor"
            color="#FFF3E0"
            iconColor="#EF6C00"
            onPress={() => router.push("/owner/my-equipments")}
          />

          <MenuListItem
            title="Earnings & History"
            sub="Track your income and bookings"
            icon="wallet"
            color="#E3F2FD"
            iconColor="#1565C0"
            onPress={() => router.push("/owner/earnings")}
          />
        </View>
        
        {/* Extra bottom padding to ensure scroll content doesn't get hidden */}
        <View style={{ height: 120 }} />
      </ScrollView>

      {/* 2. FIXED BOTTOM LOGOUT BUTTON */}
      <View style={styles.bottomActions}>
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => router.replace("/login")}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons
            name="logout"
            size={20}
            color="#D32F2F"
          />
          <Text style={styles.logoutText}>Logout Account</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

/* ===== MENU LIST ITEM COMPONENT ===== */

function MenuListItem({ title, sub, icon, color, iconColor, onPress }: any) {
  return (
    <TouchableOpacity
      style={styles.listItem}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconBox, { backgroundColor: color }]}>
        <MaterialCommunityIcons name={icon} size={26} color={iconColor} />
      </View>
      <View style={styles.listContent}>
        <Text style={styles.menuTitle}>{title}</Text>
        <Text style={styles.menuSub}>{sub}</Text>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={24} color="#CCC" />
    </TouchableOpacity>
  );
}

/* ===== STYLES ===== */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9FBF9",
  },
  scrollContainer: {
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
    marginTop: 10,
  },
  welcomeText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "600",
  },
  title: {
    fontSize: 26,
    fontWeight: "900",
    color: "#1B5E20",
    letterSpacing: -0.5,
  },
  profileBtn: {
    backgroundColor: "#FFFFFF",
    padding: 10,
    borderRadius: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  mainStatsCard: {
    borderRadius: 28,
    padding: 25,
    marginBottom: 30,
    elevation: 8,
    shadowColor: "#2E7D32",
    shadowOpacity: 0.3,
    shadowRadius: 15,
  },
  mainStatLabel: {
    color: "#C8E6C9",
    fontSize: 14,
    fontWeight: "600",
  },
  mainStatValue: {
    color: "#FFFFFF",
    fontSize: 36,
    fontWeight: "900",
    marginVertical: 8,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.2)",
    marginVertical: 15,
  },
  miniStatsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  miniStatValue: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
    textAlign: "center",
  },
  miniStatLabel: {
    color: "#C8E6C9",
    fontSize: 12,
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1A1A1A",
    marginBottom: 15,
  },
  listContainer: {
    gap: 12,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  listContent: {
    flex: 1,
    marginLeft: 15,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A1A1A",
  },
  menuSub: {
    fontSize: 13,
    color: "#757575",
    marginTop: 2,
  },
  bottomActions: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: "#F9FBF9",
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: "#FFEBEE",
    backgroundColor: "#FFF8F8",
    gap: 10,
  },
  logoutText: {
    color: "#D32F2F",
    fontWeight: "800",
    fontSize: 16,
  },
});