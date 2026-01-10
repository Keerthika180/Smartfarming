/* ================= IMPORTS ================= */

import {View,Text,StyleSheet,TouchableOpacity,ScrollView} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";

/* ================= TYPES ================= */

interface CategoryItemProps {
  title: string;
  sub: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  color: string;
  iconColor: string;
  locked?: boolean;
  onPress?: () => void;
}

/* ================= SCREEN ================= */

export default function UserHome() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {/* ===== HEADER ===== */}
        <Header />

        {/* ===== HERO ===== */}
        <HeroCard onPress={() => router.push("/equipment")} />

        {/* ===== FEATURES ===== */}
        <Text style={styles.sectionTitle}>Explore Features</Text>

        <View style={styles.categoryGrid}>
          <CategoryItem
            title="Rental Hub"
            sub="Find machines"
            icon="tools"
            color="#E8F5E9"
            iconColor="#2E7D32"
            onPress={() => router.push("/equipment")}
          />

          <CategoryItem
            title="Analytics"
            sub="Usage reports"
            icon="chart-bar"
            color="#F5F5F5"
            iconColor="#9E9E9E"
            locked
          />

          <CategoryItem
            title="AI Insights"
            sub="Smart advice"
            icon="brain"
            color="#F5F5F5"
            iconColor="#9E9E9E"
            locked
          />

          <CategoryItem
            title="Market Inquiry"
            sub="Sell harvests"
            icon="storefront-outline"
            color="#F5F5F5"
            iconColor="#9E9E9E"
            locked
          />

          <CategoryItem
            title="Weather"
            sub="Forecasts"
            icon="weather-partly-cloudy"
            color="#F5F5F5"
            iconColor="#9E9E9E"
            locked
          />
        </View>

        {/* ===== STATUS ===== */}
        <SystemStatus />

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

/* ================= SUB COMPONENTS ================= */

function Header() {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.welcomeText}>Welcome to</Text>
        <Text style={styles.userName}>AgroEquipAI 👋</Text>
      </View>

      <TouchableOpacity style={styles.notifBtn}>
        <MaterialCommunityIcons name="bell-outline" size={24} color="#333" />
      </TouchableOpacity>
    </View>
  );
}

function HeroCard({ onPress }: { onPress: () => void }) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={styles.heroCard}
    >
      <View style={styles.heroContent}>
        <View style={styles.heroTextSection}>
          <Text style={styles.heroTag}>SYSTEM ACTIVE</Text>
          <Text style={styles.heroTitle}>
            Smart Rental{"\n"}Service
          </Text>

          <View style={styles.heroBtn}>
            <Text style={styles.heroBtnText}>Rent Now</Text>
            <MaterialCommunityIcons
              name="chevron-right"
              size={18}
              color="#1B5E20"
            />
          </View>
        </View>

        <MaterialCommunityIcons
          name="tractor"
          size={110}
          color="rgba(255,255,255,0.25)"
          style={styles.heroIcon}
        />
      </View>
    </TouchableOpacity>
  );
}

function CategoryItem({
  title,
  sub,
  icon,
  color,
  iconColor,
  locked = false,
  onPress,
}: CategoryItemProps) {
  return (
    <TouchableOpacity
      style={[styles.catCard, locked && styles.catLocked]}
      onPress={onPress}
      disabled={locked}
      activeOpacity={0.7}
    >
      <View style={[styles.catIconBox, { backgroundColor: color }]}>
        <MaterialCommunityIcons name={icon} size={26} color={iconColor} />
      </View>

      <View style={styles.catTextContent}>
        <Text style={styles.catTitle}>{title}</Text>
        <Text style={styles.catSubText}>{sub}</Text>
      </View>

      {locked && (
        <View style={styles.lockBadge}>
          <MaterialCommunityIcons name="lock-outline" size={14} color="#999" />
        </View>
      )}
    </TouchableOpacity>
  );
}

function SystemStatus() {
  return (
    <View style={styles.statusCard}>
      <View style={styles.statusHeader}>
        <View style={styles.activeDot} />
        <Text style={styles.statusTitle}>System Status</Text>
      </View>

      <Text style={styles.statusDesc}>
        Currently, only the{" "}
        <Text style={styles.boldText}>Equipment Rental Hub</Text> is fully
        operational. Our team is actively working on integrating AI Insights,
        Market Trends, and Weather Analytics. These features will be available in
        the upcoming update.
      </Text>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  container: { padding: 20 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  welcomeText: { fontSize: 13, color: "#888", fontWeight: "600" },
  userName: {
    fontSize: 24,
    fontWeight: "900",
    color: "#1A1A1A",
    letterSpacing: -0.5,
  },
  notifBtn: { padding: 10, backgroundColor: "#F5F5F5", borderRadius: 15 },

  heroCard: {
    backgroundColor: "#1B5E20",
    borderRadius: 28,
    padding: 25,
    marginBottom: 30,
    overflow: "hidden",
    elevation: 4,
  },
  heroContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heroTextSection: { flex: 1, zIndex: 1 },
  heroTag: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 8,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "900",
    lineHeight: 32,
    marginBottom: 15,
  },
  heroBtn: {
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  heroBtnText: { color: "#1B5E20", fontWeight: "800", fontSize: 13 },
  heroIcon: { position: "absolute", right: -15, bottom: -15 },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1A1A1A",
    marginBottom: 15,
  },

  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  catCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    marginBottom: 5,
  },
  catLocked: { opacity: 0.6, backgroundColor: "#FAFAFA", borderColor: "#EEE" },
  catIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  catTextContent: { width: "100%" },
  catTitle: { fontSize: 15, fontWeight: "800", color: "#333" },
  catSubText: { fontSize: 11, color: "#888", marginTop: 2 },
  lockBadge: { position: "absolute", top: 12, right: 12 },

  statusCard: {
    marginTop: 25,
    backgroundColor: "#F8FBF8",
    padding: 20,
    borderRadius: 22,
    borderLeftWidth: 5,
    borderLeftColor: "#4CAF50",
  },
  statusHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#4CAF50",
  },
  statusTitle: { fontSize: 14, fontWeight: "800", color: "#1B5E20" },
  statusDesc: { fontSize: 12, color: "#555", lineHeight: 19 },
  boldText: { fontWeight: "700", color: "#1B5E20" },
});
