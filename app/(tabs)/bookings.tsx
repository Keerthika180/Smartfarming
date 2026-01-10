import { View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const bookings = [
  { id: "1", eq: "Premium Tractor", date: "12 Aug 2024", status: "Confirmed", price: "₹1,200", icon: "tractor" },
  { id: "2", eq: "Power Harvester", date: "10 Aug 2024", status: "Completed", price: "₹2,500", icon: "scythe" },
  { id: "3", eq: "Modern Plough", date: "05 Aug 2024", status: "Cancelled", price: "₹700", icon: "hand-back-right" },
];

// Status color logic
const getStatusStyle = (status: string) => {
  switch (status) {
    case "Confirmed": return { bg: "#E3F2FD", text: "#1976D2", icon: "clock-outline" };
    case "Completed": return { bg: "#E8F5E9", text: "#2E7D32", icon: "check-circle-outline" };
    case "Cancelled": return { bg: "#FFEBEE", text: "#C62828", icon: "close-circle-outline" };
    default: return { bg: "#F5F5F5", text: "#666", icon: "help-circle-outline" };
  }
};

export default function BookingHistory() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header Section */}
      <View style={styles.headerBox}>
        <Text style={styles.header}>Booking History</Text>
        <Text style={styles.subHeader}>Track your equipment rentals</Text>
      </View>

      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const statusStyle = getStatusStyle(item.status);
          return (
            <TouchableOpacity style={styles.card} activeOpacity={0.7}>
              <View style={styles.cardRow}>
                {/* Left: Icon */}
                <View style={styles.iconContainer}>
                  <MaterialCommunityIcons name={item.icon as any} size={28} color="#2E7D32" />
                </View>

                {/* Middle: Details */}
                <View style={styles.details}>
                  <Text style={styles.eqName}>{item.eq}</Text>
                  <View style={styles.dateRow}>
                    <MaterialCommunityIcons name="calendar-range" size={14} color="#888" />
                    <Text style={styles.dateText}>{item.date}</Text>
                  </View>
                  <Text style={styles.priceText}>{item.price}</Text>
                </View>

                {/* Right: Status Badge */}
                <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
                  <MaterialCommunityIcons name={statusStyle.icon as any} size={14} color={statusStyle.text} />
                  <Text style={[styles.statusText, { color: statusStyle.text }]}>{item.status}</Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAF8" },
  
  headerBox: {
    paddingHorizontal: 22,
    paddingVertical: 15,
    backgroundColor: "#FFF",
  },
  header: { 
    fontSize: 26, 
    fontWeight: "900", 
    color: "#1B5E20",
    letterSpacing: -0.5
  },
  subHeader: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
    fontWeight: "500"
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    // Soft Shadow
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    borderWidth: 1,
    borderColor: "#F0F0F0"
  },
  cardRow: { 
    flexDirection: "row", 
    alignItems: "center" 
  },
  iconContainer: {
    width: 55,
    height: 55,
    backgroundColor: "#F1F8E9",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  details: { 
    flex: 1, 
    marginLeft: 15 
  },
  eqName: { 
    fontSize: 17, 
    fontWeight: "800", 
    color: "#1A1A1A" 
  },
  dateRow: { 
    flexDirection: "row", 
    alignItems: "center", 
    gap: 5, 
    marginTop: 4 
  },
  dateText: { 
    fontSize: 12, 
    color: "#888", 
    fontWeight: "600" 
  },
  priceText: {
    fontSize: 15,
    fontWeight: "800",
    color: "#2E7D32",
    marginTop: 6
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    alignSelf: "flex-start"
  },
  statusText: { 
    fontSize: 11, 
    fontWeight: "800",
  },
});