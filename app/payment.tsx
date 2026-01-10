import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function PaymentScreen() {
  const router = useRouter();
  const { name, price, date, time, location } = useLocalSearchParams();
  const [selected, setSelected] = useState<string | null>(null);

  const PaymentOption = ({ title, icon, type }: { title: string, icon: any, type: string }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[styles.option, selected === title && styles.selectedOption]}
      onPress={() => setSelected(title)}
    >
      <View style={styles.optionLeft}>
        <View style={[styles.iconCircle, selected === title && styles.selectedIconCircle]}>
          <MaterialCommunityIcons 
            name={icon} 
            size={24} 
            color={selected === title ? "#FFF" : "#555"} 
          />
        </View>
        <Text style={[styles.optionText, selected === title && styles.selectedText]}>{title}</Text>
      </View>
      <View style={[styles.radio, selected === title && styles.radioSelected]}>
        {selected === title && <View style={styles.radioInner} />}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.wrapper}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.headerNav}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialCommunityIcons name="chevron-left" size={28} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* Booking Summary Card */}
        <View style={styles.summaryCard}>
          <Text style={styles.cardTag}>BOOKING SUMMARY</Text>
          <Text style={styles.itemName}>{name}</Text>
          
          <View style={styles.divider} />
          
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <MaterialCommunityIcons name="calendar" size={14} color="#888" />
              <Text style={styles.summaryValue}>{date}</Text>
            </View>
            <View style={styles.summaryItem}>
              <MaterialCommunityIcons name="clock-outline" size={14} color="#888" />
              <Text style={styles.summaryValue}>{time}</Text>
            </View>
          </View>

          <View style={[styles.summaryItem, { marginTop: 8 }]}>
            <MaterialCommunityIcons name="map-marker-outline" size={14} color="#888" />
            <Text style={styles.summaryValue} numberOfLines={1}>{location}</Text>
          </View>

          <View style={styles.priceContainer}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalPrice}>{price}</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>UPI Methods</Text>
        <PaymentOption title="Google Pay" icon="google" type="upi" />
        <PaymentOption title="PhonePe" icon="alpha-p-circle-outline" type="upi" />
        <PaymentOption title="Paytm" icon="wallet-outline" type="upi" />

        <Text style={styles.sectionLabel}>Other Options</Text>
        <PaymentOption title="Cash on Delivery" icon="cash-marker" type="other" />
        
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating Bottom Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.payBtn, !selected && styles.disabledBtn]}
          disabled={!selected}
          onPress={() => router.push({
            pathname: "/payment-processing",
            params: { method: selected },
          })}
        >
          <Text style={styles.payBtnText}>Pay {price}</Text>
          <MaterialCommunityIcons name="lock-outline" size={18} color="#FFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: "#F9FAF9" },
  headerNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFF'
  },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: "800", color: "#1A1A1A" },
  
  container: { padding: 16 },
  
  summaryCard: {
    backgroundColor: "#1B5E20",
    padding: 20,
    borderRadius: 24,
    marginBottom: 25,
    elevation: 8,
    shadowColor: "#1B5E20",
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  cardTag: { color: "rgba(255,255,255,0.6)", fontSize: 10, fontWeight: "800", letterSpacing: 1 },
  itemName: { color: "#FFF", fontSize: 20, fontWeight: "900", marginTop: 4 },
  divider: { height: 1, backgroundColor: "rgba(255,255,255,0.1)", marginVertical: 15 },
  summaryRow: { flexDirection: 'row', gap: 20 },
  summaryItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  summaryValue: { color: "#E8F5E9", fontSize: 13, fontWeight: "500" },
  
  priceContainer: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 12,
    borderRadius: 12
  },
  totalLabel: { color: "#FFF", fontSize: 14 },
  totalPrice: { color: "#FFF", fontSize: 22, fontWeight: "900" },

  sectionLabel: { fontSize: 14, fontWeight: "800", color: "#666", marginBottom: 12, marginTop: 10, marginLeft: 4 },
  
  option: {
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 18,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EEE"
  },
  selectedOption: { borderColor: "#1B5E20", backgroundColor: "#F1F8E9" },
  optionLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconCircle: { width: 44, height: 44, borderRadius: 22, backgroundColor: "#F5F5F5", justifyContent: 'center', alignItems: 'center' },
  selectedIconCircle: { backgroundColor: "#1B5E20" },
  optionText: { fontSize: 15, fontWeight: "600", color: "#444" },
  selectedText: { color: "#1B5E20" },
  
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: "#DDD", justifyContent: 'center', alignItems: 'center' },
  radioSelected: { borderColor: "#1B5E20" },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: "#1B5E20" },

  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#FFF',
    padding: 20,
    paddingBottom: 30,
    borderTopWidth: 1,
    borderTopColor: '#EEE'
  },
  payBtn: {
    backgroundColor: "#1B5E20",
    padding: 18,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10
  },
  disabledBtn: { backgroundColor: "#CCC" },
  payBtnText: { color: "#fff", fontSize: 16, fontWeight: "800" },
});