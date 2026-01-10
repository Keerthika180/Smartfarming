import { View, Text, StyleSheet, FlatList } from "react-native";

const earningsData = [
  { id: "1", equipment: "Tractor", date: "12 Jan 2026", amount: "₹3,000" },
  { id: "2", equipment: "Rotavator", date: "10 Jan 2026", amount: "₹2,500" },
  { id: "3", equipment: "Seeder", date: "08 Jan 2026", amount: "₹1,800" },
];

export default function Earnings() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Earnings</Text>

      {/* Total */}
      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>Total Earnings</Text>
        <Text style={styles.totalValue}>₹18,000</Text>
      </View>

      <Text style={styles.section}>Recent Bookings</Text>

      <FlatList
        data={earningsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View>
              <Text style={styles.eq}>{item.equipment}</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>
            <Text style={styles.amount}>{item.amount}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F9F4",
    padding: 22,
  },
  header: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1B5E20",
    marginBottom: 20,
  },

  totalCard: {
    backgroundColor: "#2E7D32",
    borderRadius: 20,
    padding: 20,
    marginBottom: 26,
  },
  totalLabel: {
    fontSize: 13,
    color: "#C8E6C9",
  },
  totalValue: {
    fontSize: 26,
    fontWeight: "800",
    color: "#FFFFFF",
    marginTop: 6,
  },

  section: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1B5E20",
    marginBottom: 12,
  },

  item: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    elevation: 2,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  eq: {
    fontSize: 15,
    fontWeight: "700",
    color: "#2E7D32",
  },
  date: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },
  amount: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1B5E20",
  },
});
