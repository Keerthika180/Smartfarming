import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function PaymentSuccess() {
  const router = useRouter();
  const { method } = useLocalSearchParams();

  const transactionId = "TXN" + Math.floor(Math.random() * 10000000);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.content}>
        {/* Success Animation Circle */}
        <View style={styles.successCircle}>
          <View style={styles.innerCircle}>
            <MaterialCommunityIcons name="check-bold" size={60} color="#FFF" />
          </View>
        </View>

        <Text style={styles.title}>Booking Confirmed!</Text>
        <Text style={styles.msg}>
          Your payment has been successfully processed using <Text style={styles.bold}>{method}</Text>
        </Text>

        {/* Receipt Details Card */}
        <View style={styles.receiptCard}>
          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>Transaction ID</Text>
            <Text style={styles.receiptValue}>{transactionId}</Text>
          </View>
          
          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>Status</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>SUCCESS</Text>
            </View>
          </View>

          <View style={styles.dottedLine} />

          <Text style={styles.footerNote}>
            Equipment details and owner contact have been sent to your registered mobile number.
          </Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.primaryBtn}
          onPress={() => router.replace("/(tabs)")}
        >
          <Text style={styles.primaryBtnText}>Go to Dashboard</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.6}
          style={styles.secondaryBtn}
          onPress={() => { /* Download receipt logic */ }}
        >
          <MaterialCommunityIcons name="download" size={20} color="#2E7D32" />
          <Text style={styles.secondaryBtnText}>Download Receipt</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
  },
  successCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  innerCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#2E7D32",
    justifyContent: "center",
    alignItems: "center",
    // Elevation for pop-up effect
    elevation: 10,
    shadowColor: "#2E7D32",
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: "900",
    color: "#1B5E20",
    letterSpacing: -0.5,
  },
  msg: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    marginTop: 10,
    lineHeight: 22,
  },
  bold: {
    fontWeight: "800",
    color: "#1B5E20",
  },
  receiptCard: {
    width: "100%",
    backgroundColor: "#F9FAF9",
    borderRadius: 24,
    padding: 20,
    marginTop: 35,
    borderWidth: 1,
    borderColor: "#EEF2EE",
  },
  receiptRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  receiptLabel: {
    fontSize: 13,
    color: "#888",
    fontWeight: "600",
  },
  receiptValue: {
    fontSize: 13,
    color: "#333",
    fontWeight: "700",
  },
  statusBadge: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    color: "#2E7D32",
    fontSize: 11,
    fontWeight: "800",
  },
  dottedLine: {
    height: 1,
    borderWidth: 1,
    borderColor: "#DDD",
    borderStyle: "dashed",
    marginVertical: 15,
  },
  footerNote: {
    fontSize: 12,
    color: "#999",
    textAlign: "center",
    lineHeight: 18,
  },
  footer: {
    padding: 20,
    paddingBottom: 40,
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: "#1B5E20",
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: "center",
  },
  primaryBtnText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "800",
  },
  secondaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    gap: 8,
  },
  secondaryBtnText: {
    color: "#2E7D32",
    fontSize: 15,
    fontWeight: "700",
  },
});