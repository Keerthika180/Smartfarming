

import { useRouter } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

/* Increased values */
const CARD_PADDING = width * 0.05;
const ICON_SIZE = width * 0.075;

export default function MachineCategories() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.title}>Machine Categories</Text>
        <Text style={styles.subtitle}>
          Choose a category to see available machines nearby
        </Text>

        <CategoryCard
          icon="tractor"
          iconBg="#E8F5E9"
          title="Land Preparation"
          subtitle="Ploughing, tilling & soil prep"
          iconColor="#2E7D32"
          onPress={() => router.push({
                pathname: "/owner/add-equipment",
                params: { category: "Land Preparation" },
          })}
        />

        <CategoryCard
          icon="leaf"
          iconBg="#E3F2FD"
          title="Sowing & Planting"
          subtitle="Seed drills & planters"
          iconColor="#1565C0"
          onPress={() =>  router.push({
                pathname: "/owner/add-equipment",
                params: { category: "Sowing & Planting" },
          })}
        />

        <CategoryCard
          icon="water-pump"
          iconBg="#E1F5FE"
          title="Irrigation"
          subtitle="Water supply equipment"
          iconColor="#0277BD"
          onPress={() =>  router.push({
                pathname: "/owner/add-equipment",
                params: { category: "Irrigation" },
          })}
        />

        <CategoryCard
          icon="help-circle-outline"
          iconBg="#FFF3E0"
          title="Harvesting"
          subtitle="Harvesters & cutters"
          iconColor="#EF6C00"
          onPress={() =>  router.push({
                pathname: "/owner/add-equipment",
                params: { category: "Harvesting" },
          })}
        />

        <CategoryCard
          icon="warehouse"
          iconBg="#F3E5F5"
          title="Post Harvest"
          subtitle="Cleaning & storage tools"
          iconColor="#6A1B9A"
          onPress={() =>  router.push({
                pathname: "/owner/add-equipment",
                params: { category: "Post Harvest" },
          })}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function CategoryCard({
  icon,
  iconBg,
  iconColor,
  title,
  subtitle,
  onPress,
}: {
  icon: any;
  iconBg: string;
  iconColor: string;
  title: string;
  subtitle: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity activeOpacity={0.85} style={styles.card} onPress={onPress}>
      <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
        <MaterialCommunityIcons
          name={icon}
          size={ICON_SIZE}
          color={iconColor}
        />
      </View>

      <View style={styles.textSection}>
        <Text numberOfLines={1} style={styles.cardTitle}>
          {title}
        </Text>
        <Text numberOfLines={2} style={styles.cardSubtitle}>
          {subtitle}
        </Text>
      </View>

      <MaterialCommunityIcons
        name="chevron-right"
        size={ICON_SIZE}
        color="#9E9E9E"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    /* 🔥 Reduced side padding for wider cards */
    paddingHorizontal: width * 0.03,
    paddingTop: width * 0.05,
    paddingBottom: width * 0.08,
  },
  title: {
    fontSize: width * 0.065,
    fontWeight: "800",
    color: "#1B5E20",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: width * 0.038,
    color: "#666",
    marginBottom: width * 0.06,
    fontWeight: "500",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: CARD_PADDING,
    borderRadius: 20,
    marginBottom: width * 0.045,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
  },
  iconBox: {
    /* 🔥 Bigger icon box */
    width: width * 0.15,
    height: width * 0.15,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: width * 0.045,
  },
  textSection: {
    flex: 1,
  },
  cardTitle: {
    fontSize: width * 0.043,
    fontWeight: "700",
    color: "#212121",
  },
  cardSubtitle: {
    fontSize: width * 0.034,
    color: "#757575",
    marginTop: 5,
    fontWeight: "500",
  },
});