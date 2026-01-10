import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useEquipments } from "../../src/context/EquipmentContext";

export default function AddEquipment() {
  const router = useRouter();
  const { addEquipment } = useEquipments();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleAdd = () => {
    if (!name || !price) {
      alert("Please fill all details");
      return;
    }

    addEquipment({
      id: Date.now().toString(),
      name,
      price: `₹${price}/day`,
      status: "Available",
    });

    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
          
          {/* Back Button & Header */}
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#1B5E20" />
          </TouchableOpacity>

          <View style={styles.headerSection}>
            <Text style={styles.headerTitle}>Add Equipment</Text>
            <Text style={styles.subTitle}>List your machine and start earning</Text>
          </View>

          {/* Form Card */}
          <View style={styles.card}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Equipment Name</Text>
              <View style={styles.inputWrapper}>
                <MaterialCommunityIcons name="tractor" size={20} color="#2E7D32" style={styles.inputIcon} />
                <TextInput
                  placeholder="Eg: Tractor"
                  placeholderTextColor="#999"
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Rental Price (Per Day)</Text>
              <View style={styles.inputWrapper}>
                <Text style={styles.currencyPrefix}>₹</Text>
                <TextInput
                  placeholder="Eg: 1500"
                  placeholderTextColor="#999"
                  keyboardType="number-pad"
                  style={styles.input}
                  value={price}
                  onChangeText={setPrice}
                />
              </View>
            </View>

            {/* Hint Box */}
            <View style={styles.hintBox}>
              <MaterialCommunityIcons name="information-outline" size={16} color="#666" />
              <Text style={styles.hintText}>
                Make sure the price is competitive for your area.
              </Text>
            </View>

            <TouchableOpacity style={styles.mainButton} onPress={handleAdd} activeOpacity={0.8}>
              <LinearGradientButton text="List Equipment Now" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// Simple Helper for Button Look
function LinearGradientButton({ text }: { text: string }) {
  return (
    <View style={styles.gradientBtn}>
      <Text style={styles.buttonText}>{text}</Text>
      <MaterialCommunityIcons name="check-circle" size={20} color="#FFF" />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9FBF9",
  },
  container: {
    padding: 24,
  },
  backBtn: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
    marginBottom: 20,
  },
  headerSection: {
    marginBottom: 30,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "900",
    color: "#1B5E20",
  },
  subTitle: {
    fontSize: 15,
    color: "#666",
    marginTop: 4,
    fontWeight: "500",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 24,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 15,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#444",
    marginBottom: 8,
    marginLeft: 4,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F7F5",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E0EADD",
    paddingHorizontal: 15,
  },
  inputIcon: {
    marginRight: 10,
  },
  currencyPrefix: {
    fontSize: 16,
    fontWeight: "800",
    color: "#2E7D32",
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 15,
    color: "#333",
    fontWeight: "600",
  },
  hintBox: {
    flexDirection: "row",
    backgroundColor: "#F1F1F1",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  hintText: {
    fontSize: 12,
    color: "#666",
    marginLeft: 8,
    flex: 1,
  },
  mainButton: {
    marginTop: 30,
  },
  gradientBtn: {
    backgroundColor: "#2E7D32",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 18,
    borderRadius: 18,
    gap: 10,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
});