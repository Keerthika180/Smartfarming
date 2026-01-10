import { View, Text, StyleSheet, ActivityIndicator, StatusBar } from "react-native";
import { useEffect } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function PaymentProcessing() {
  const router = useRouter();
  const { method } = useLocalSearchParams();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace({
        pathname: "/payment-success",
        params: { method },
      });
    }, 3000); // 3 seconds for a realistic feel

    return () => clearTimeout(timer);
  }, [router, method]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.content}>
        {/* Security Badge */}
        <View style={styles.securityBadge}>
          <MaterialCommunityIcons name="shield-check" size={20} color="#2E7D32" />
          <Text style={styles.securityText}>Secure Encrypted Payment</Text>
        </View>

        {/* Loader Section */}
        <View style={styles.loaderBox}>
          <ActivityIndicator size="large" color="#1B5E20" style={styles.spinner} />
          <Text style={styles.mainText}>Processing Payment</Text>
          <Text style={styles.subText}>
            Connecting to <Text style={styles.bold}>{method}</Text> gateway...
          </Text>
        </View>

        {/* Warning Note */}
        <View style={styles.warningBox}>
          <MaterialCommunityIcons name="alert-circle-outline" size={18} color="#888" />
          <Text style={styles.warningText}>
            Please do not close the app or refresh the page.
          </Text>
        </View>
      </View>

      {/* Footer Branding */}
      <View style={styles.footer}>
        <Text style={styles.footerBranding}>AgroEquipAI Payments</Text>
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
    paddingHorizontal: 30,
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 40,
  },
  securityText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2E7D32',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  loaderBox: {
    alignItems: 'center',
    marginBottom: 50,
  },
  spinner: {
    transform: [{ scale: 1.5 }],
    marginBottom: 25,
  },
  mainText: {
    fontSize: 22,
    fontWeight: "900",
    color: "#1A1A1A",
    letterSpacing: -0.5,
  },
  subText: {
    marginTop: 8,
    fontSize: 14,
    color: "#666",
    textAlign: 'center',
  },
  bold: {
    fontWeight: '800',
    color: '#1B5E20',
  },
  warningBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#F5F5F5',
    padding: 12,
    borderRadius: 12,
  },
  warningText: {
    fontSize: 12,
    color: "#888",
    fontWeight: "500",
  },
  footer: {
    paddingBottom: 30,
    alignItems: 'center',
  },
  footerBranding: {
    fontSize: 12,
    color: '#BBB',
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});