

import axios from "axios";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  Dimensions,
} from "react-native";
import { useEffect, useState } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";

const { width } = Dimensions.get("window");

export default function AddEquipment() {
  const router = useRouter();
  const params = useLocalSearchParams<{ category?: string }>();
  const category = params.category ?? "General";

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState<string | null>(null);

  /* Ask permission once */
  useEffect(() => {
    ImagePicker.requestMediaLibraryPermissionsAsync();
  }, []);

  /* Pick Image */
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  /* Save Equipment (BACKEND CONNECTED) */
  const handleAdd = async () => {
    if (!name || !price || !image) {
      alert("Please fill all details and add image");
      return;
    }

    try {
      await axios.post("http://10.152.103.78:5000/api/equipments/add", {
        name,
        price: `₹${price}/day`,
        category,
        image,
        status: "Available",
        ownerId: "owner123",
      });

      alert("Equipment added successfully");
      router.back();
    } catch (error) {
      console.log(error);
      alert("Failed to add equipment");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          {/* Back Button */}
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <MaterialCommunityIcons
              name="arrow-left"
              size={24}
              color="#1B5E20"
            />
          </TouchableOpacity>

          {/* Header */}
          <View style={styles.headerSection}>
            <Text style={styles.headerTitle}>Add Equipment</Text>
            <Text style={styles.subTitle}>Category: {category}</Text>
          </View>

          {/* Form Card */}
          <View style={styles.card}>
            {/* Image Picker */}
            <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
              {image ? (
                <Image source={{ uri: image }} style={styles.imagePreview} />
              ) : (
                <>
                  <MaterialCommunityIcons
                    name="camera-plus"
                    size={30}
                    color="#2E7D32"
                  />
                  <Text style={styles.imageText}>Add Equipment Image</Text>
                </>
              )}
            </TouchableOpacity>

            {/* Equipment Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Equipment Name</Text>
              <View style={styles.inputWrapper}>
                <MaterialCommunityIcons
                  name="tractor"
                  size={20}
                  color="#2E7D32"
                  style={styles.inputIcon}
                />
                <TextInput
                  placeholder="Eg: Tractor"
                  placeholderTextColor="#999"
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                />
              </View>
            </View>

            {/* Price */}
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

            {/* Hint */}
            <View style={styles.hintBox}>
              <MaterialCommunityIcons
                name="information-outline"
                size={16}
                color="#666"
              />
              <Text style={styles.hintText}>
                Make sure the price is competitive for your area.
              </Text>
            </View>

            {/* Submit */}
            <TouchableOpacity
              style={styles.mainButton}
              onPress={handleAdd}
              activeOpacity={0.85}
            >
              <View style={styles.gradientBtn}>
                <Text style={styles.buttonText}>List Equipment Now</Text>
                <MaterialCommunityIcons
                  name="check-circle"
                  size={20}
                  color="#FFF"
                />
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F9FBF9" },
  container: { padding: width * 0.06 },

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

  headerSection: { marginBottom: 30 },
  headerTitle: {
    fontSize: width * 0.07,
    fontWeight: "900",
    color: "#1B5E20",
  },
  subTitle: {
    fontSize: width * 0.038,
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

  imagePicker: {
    height: 160,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E0EADD",
    backgroundColor: "#F5F7F5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
  },
  imagePreview: {
    width: "100%",
    height: "100%",
    borderRadius: 20,
  },
  imageText: {
    marginTop: 8,
    color: "#2E7D32",
    fontWeight: "600",
  },

  inputGroup: { marginBottom: 20 },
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
  inputIcon: { marginRight: 10 },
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

  mainButton: { marginTop: 30 },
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