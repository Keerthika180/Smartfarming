import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  ScrollView,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import * as Location from "expo-location";
import DateTimePicker from "@react-native-community/datetimepicker";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function BookingScreen() {
  const { name, price } = useLocalSearchParams();
  const router = useRouter();

  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<Date | null>(null);
  const [location, setLocation] = useState("Detecting location...");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  // GPS Logic
  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setLocation("Location permission denied");
        return;
      }
      let loc = await Location.getCurrentPositionAsync({});
      setLocation(
        `Lat ${loc.coords.latitude.toFixed(4)}, Lng ${loc.coords.longitude.toFixed(4)}`
      );
    })();
  }, []);

  const confirmBooking = () => {
    if (!date || !time) {
      alert("Please select date and time");
      return;
    }
    router.push({
      pathname: "/payment",
      params: {
        name,
        price,
        date: date.toDateString(),
        time: time.toLocaleTimeString(),
        location,
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* Top Navigation */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <MaterialCommunityIcons name="chevron-left" size={28} color="#1B5E20" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Booking Details</Text>
          <View style={{ width: 45 }} />
        </View>

        {/* Equipment Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons name="tractor" size={32} color="#2E7D32" />
          </View>
          <View style={styles.summaryText}>
            <Text style={styles.itemName}>{name}</Text>
            <Text style={styles.itemPrice}>{price}</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>Schedule Service</Text>

        {/* Date Selector */}
        <TouchableOpacity
          style={styles.selector}
          onPress={() => setShowDatePicker(true)}
          activeOpacity={0.7}
        >
          <View style={styles.selectorLeft}>
            <MaterialCommunityIcons name="calendar-month" size={22} color="#2E7D32" />
            <Text style={styles.selectorText}>
              {date ? date.toDateString() : "Select Date"}
            </Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={20} color="#999" />
        </TouchableOpacity>

        {/* Time Selector */}
        <TouchableOpacity
          style={styles.selector}
          onPress={() => setShowTimePicker(true)}
          activeOpacity={0.7}
        >
          <View style={styles.selectorLeft}>
            <MaterialCommunityIcons name="clock-outline" size={22} color="#2E7D32" />
            <Text style={styles.selectorText}>
              {time ? time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Select Time"}
            </Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={20} color="#999" />
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={date || new Date()}
            mode="date"
            minimumDate={new Date()}
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={(_, selectedDate) => {
              setShowDatePicker(false);
              if (selectedDate) setDate(selectedDate);
            }}
          />
        )}

        {showTimePicker && (
          <DateTimePicker
            value={time || new Date()}
            mode="time"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={(_, selectedTime) => {
              setShowTimePicker(false);
              if (selectedTime) setTime(selectedTime);
            }}
          />
        )}

        {/* Location Box */}
        <Text style={styles.sectionLabel}>Service Location</Text>
        <View style={styles.locationBox}>
          <View style={styles.locIconBg}>
            <MaterialCommunityIcons name="map-marker" size={20} color="#D32F2F" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.locTitle}>Current Location</Text>
            <Text style={styles.locCoords}>{location}</Text>
          </View>
        </View>

        {/* Info Box */}
        <View style={styles.infoNote}>
          <MaterialCommunityIcons name="alert-circle-outline" size={18} color="#666" />
          <Text style={styles.infoNoteText}>
            Owner will be notified once you confirm. Pay after the service is completed.
          </Text>
        </View>

        {/* Bottom Confirm Button */}
        <TouchableOpacity style={styles.confirmBtn} onPress={confirmBooking} activeOpacity={0.8}>
          <Text style={styles.confirmText}>Confirm & Proceed</Text>
          <MaterialCommunityIcons name="arrow-right" size={20} color="#FFF" />
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F9FBF9" },
  container: { padding: 20 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  backBtn: {
    backgroundColor: "#FFF",
    padding: 8,
    borderRadius: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  headerTitle: { fontSize: 20, fontWeight: "900", color: "#1B5E20" },
  
  summaryCard: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 24,
    alignItems: "center",
    marginBottom: 30,
    elevation: 4,
    shadowColor: "#2E7D32",
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
  },
  summaryText: { marginLeft: 15 },
  itemName: { fontSize: 18, fontWeight: "800", color: "#333" },
  itemPrice: { fontSize: 15, color: "#2E7D32", fontWeight: "700", marginTop: 2 },
  
  sectionLabel: { fontSize: 15, fontWeight: "800", color: "#444", marginBottom: 12, marginTop: 5 },
  
  selector: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 18,
    marginBottom: 15,
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#EDF2ED",
  },
  selectorLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  selectorText: { fontSize: 15, color: "#333", fontWeight: "600" },

  locationBox: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#EDF2ED",
  },
  locIconBg: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#FFEBEE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  locTitle: { fontSize: 14, fontWeight: "800", color: "#333" },
  locCoords: { fontSize: 12, color: "#777", marginTop: 2 },

  infoNote: {
    flexDirection: "row",
    backgroundColor: "#F1F1F1",
    padding: 15,
    borderRadius: 15,
    gap: 10,
    alignItems: "center",
    marginBottom: 30,
  },
  infoNoteText: { fontSize: 12, color: "#666", flex: 1, lineHeight: 18 },

  confirmBtn: {
    backgroundColor: "#2E7D32",
    flexDirection: "row",
    padding: 20,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    elevation: 8,
    shadowColor: "#2E7D32",
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  confirmText: { color: "#fff", fontSize: 16, fontWeight: "800" },
});