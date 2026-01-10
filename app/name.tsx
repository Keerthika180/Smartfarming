import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function NameScreen() {
  const router = useRouter();
  const [name, setName] = useState("");

  const saveName = async () => {
    if (name.trim().length < 3) {
      alert("Please enter a valid name (min 3 characters)");
      return;
    }

    try {
      const raw = await AsyncStorage.getItem("user");
      const user = raw ? JSON.parse(raw) : {};

      await AsyncStorage.setItem(
        "user",
        JSON.stringify({
          ...user,
          name: name.trim(),
        })
      );

      if (user.role === "owner") {
        router.replace("/owner");
      } else {
        router.replace("/(tabs)");
      }

    } catch (e) {
      console.log("SAVE NAME ERROR:", e);
      alert("Something went wrong");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        <View style={styles.content}>
          {/* Decorative Icon */}
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons name="account-circle" size={50} color="#2E7D32" />
          </View>

          <Text style={styles.title}>What should we call you?</Text>
          <Text style={styles.sub}>This will appear on your profile and bookings</Text>

          <View style={styles.inputWrapper}>
            <TextInput
              placeholder="Enter your full name"
              placeholderTextColor="#999"
              value={name}
              onChangeText={setName}
              style={styles.input}
              autoFocus={true}
            />
          </View>

          <TouchableOpacity 
            activeOpacity={0.8}
            style={[styles.button, name.trim().length < 3 && styles.buttonDisabled]} 
            onPress={saveName}
          >
            <Text style={styles.buttonText}>Continue</Text>
            <MaterialCommunityIcons name="arrow-right" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9FBF9",
  },
  container: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: "center",
  },
  content: {
    alignItems: "center",
  },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 10,
    color: "#1B5E20",
    letterSpacing: -0.5,
  },
  sub: {
    fontSize: 15,
    textAlign: "center",
    marginBottom: 35,
    color: "#666",
    lineHeight: 22,
  },
  inputWrapper: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#E0E0E0",
    marginBottom: 25,
    paddingHorizontal: 15,
    // Soft Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  input: {
    height: 60,
    fontSize: 18,
    color: "#212121",
    fontWeight: "600",
  },
  button: {
    backgroundColor: "#2E7D32",
    flexDirection: "row",
    height: 60,
    width: "100%",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    elevation: 4,
  },
  buttonDisabled: {
    backgroundColor: "#A5D6A7",
    elevation: 0,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
  },
});