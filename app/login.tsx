import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLanguage } from "../src/context/LanguageContext";
import { showAlert } from "../src/utils/showAlert";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";

/* ================= TYPES ================= */

interface UserData {
  phone: string;
  role: "user" | "owner";
  name?: string;
}

interface OtpResponse {
  otp: string;
  code?: string;
  message?: string;
}

/* ================= SCREEN ================= */

export default function LoginScreen() {
  const { t } = useLanguage();
  const { role } = useLocalSearchParams<{ role: "user" | "owner" }>();
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  const BASE_URL = "http://192.168.161.90:5000";

  /* ===== SEND OTP ===== */
  const sendOtp = async (): Promise<void> => {
    const phoneRegex = /^[0-9]{10}$/;

    if (!phoneRegex.test(phone)) {
      showAlert(t.errorTitle, t.invalidPhone);
      return;
    }

    try {
      const res = await fetch(`${BASE_URL}/api/auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });

      const data: OtpResponse = await res.json();
      setOtpSent(true);
      showAlert(t.otpTitle, `${t.otpSent}\nOTP: ${data.otp}`);
    } catch (err) {
      console.error("SEND OTP ERROR:", err);
      showAlert(t.errorTitle, t.otpFailed);
    }
  };

  /* ===== VERIFY OTP ===== */
  const verifyOtp = async (): Promise<void> => {
  try {
    const res = await fetch(`${BASE_URL}/api/auth/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, otp }),
    });

    const data: OtpResponse = await res.json();

    if (!res.ok || data.code === "INVALID_OTP") {
      showAlert(t.errorTitle, t.invalidOtp);
      return;
    }

    const raw = await AsyncStorage.getItem("user");
    const existingUser: Partial<UserData> = raw ? JSON.parse(raw) : {};

    const updatedUser: UserData = {
      phone,
      role: role === "owner" ? "owner" : "user",
      name: existingUser.name,
    };

    await AsyncStorage.setItem("user", JSON.stringify(updatedUser));
    showAlert(t.successTitle, t.loginSuccess);

    router.replace("/name");

  } catch (err) {
    console.error("VERIFY OTP ERROR:", err);
    showAlert(t.errorTitle, t.loginFailed);
  }
};

  /* ================= UI ================= */

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.screen}
      >
        <View style={styles.container}>

          {/* HEADER */}
          <View style={styles.headerSection}>
            <View style={styles.logoCircle}>
              <MaterialCommunityIcons name="leaf" size={40} color="#FFFFFF" />
            </View>

            <Text style={styles.appName}>AgroEquipAI</Text>

            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>
                {role === "owner" ? t.roleOwner : t.roleUser}
              </Text>
            </View>
          </View>

          {/* LOGIN CARD */}
          <View style={styles.card}>
            <Text style={styles.loginTitle}>{t.loginTitle}</Text>
            <Text style={styles.loginSubtitle}>
              Login to manage your farm assets
            </Text>

            {/* PHONE */}
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>{t.phoneLabel}</Text>

              <View style={styles.phoneInputContainer}>
                <View style={styles.countryCode}>
                  <Text style={styles.countryText}>🇮🇳 +91</Text>
                </View>

                <TextInput
                  placeholder="00000 00000"
                  keyboardType="number-pad"
                  maxLength={10}
                  style={styles.phoneInput}
                  value={phone}
                  onChangeText={(t) => setPhone(t.replace(/[^0-9]/g, ""))}
                />
              </View>
            </View>

            {/* OTP */}
            {otpSent && (
              <View style={[styles.inputWrapper, { marginTop: 18 }]}>
                <Text style={styles.inputLabel}>{t.otpLabel}</Text>
                <TextInput
                  placeholder="• • • •"
                  keyboardType="number-pad"
                  maxLength={4}
                  style={styles.otpInput}
                  value={otp}
                  onChangeText={(t) => setOtp(t.replace(/[^0-9]/g, ""))}
                />
              </View>
            )}

            {/* BUTTON */}
            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.primaryButton}
              onPress={otpSent ? verifyOtp : sendOtp}
            >
              <Text style={styles.buttonText}>
                {otpSent ? t.verify : t.sendOtp}
              </Text>
              <MaterialCommunityIcons
                name="arrow-right"
                size={20}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </View>

        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9FBF9",
  },

  screen: {
    flex: 1,
  },

  container: {
    flex: 1,
    paddingHorizontal: 25,
    justifyContent: "center",
  },

  headerSection: {
    alignItems: "center",
    marginBottom: 30,
  },

  logoCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#2E7D32",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    elevation: 4,
  },

  appName: {
    fontSize: 26,
    fontWeight: "900",
    color: "#1B5E20",
  },

  roleBadge: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    marginTop: 8,
  },

  roleText: {
    color: "#2E7D32",
    fontSize: 11,
    fontWeight: "800",
    textTransform: "uppercase",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 24,
    elevation: 6,
  },

  loginTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#212121",
    textAlign: "center",
  },

  loginSubtitle: {
    fontSize: 13,
    color: "#757575",
    textAlign: "center",
    marginTop: 4,
    marginBottom: 24,
  },

  inputWrapper: {
    width: "100%",
  },

  inputLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#455A64",
    marginBottom: 6,
  },

  phoneInputContainer: {
    flexDirection: "row",
    borderWidth: 1.5,
    borderColor: "#E0E0E0",
    borderRadius: 12,
    overflow: "hidden",
  },

  countryCode: {
    paddingHorizontal: 12,
    justifyContent: "center",
    backgroundColor: "#F5F5F5",
    borderRightWidth: 1,
    borderRightColor: "#E0E0E0",
  },

  countryText: {
    fontWeight: "700",
    color: "#616161",
  },

  phoneInput: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    fontWeight: "600",
  },

  otpInput: {
    borderWidth: 1.5,
    borderColor: "#E0E0E0",
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    textAlign: "center",
  },

  primaryButton: {
    backgroundColor: "#2E7D32",
    flexDirection: "row",
    height: 52,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    marginRight: 8,
  },
});
