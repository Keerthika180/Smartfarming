import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SplashScreen() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../assets/bg.png")}
      style={styles.bg}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" />

      {/* Stronger Gradient for better text clarity */}
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.5)", "rgba(0,0,0,0.9)"]}
        style={styles.overlay}
      />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.contentContainer}>
          
          {/* Top Section - Badge */}
          <View style={styles.badge}>
            <Text style={styles.badgeText}>🌱 INNOVATING AGRICULTURE</Text>
          </View>

          {/* Middle Section - Typography */}
          <View style={styles.headerSection}>
            <Text style={styles.title}>
              AgroEquip<Text style={styles.highlightText}>AI</Text>
            </Text>
            <View style={styles.separator} />
            <Text style={styles.subtitle}>Smart Farming Made Simple</Text>
          </View>

          {/* Description - Alignment is key here */}
          <Text style={styles.desc}>
            Everything a modern farmer needs in one place.
          </Text>

          {/* Bottom Section - Action */}
          <View style={styles.buttonWrapper}>
            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.button}
              onPress={() => router.replace("/language")}
            >
              <Text style={styles.buttonText}>Get Started</Text>
              <View style={styles.iconCircle}>
                <Text style={styles.arrowIcon}>→</Text>
              </View>
            </TouchableOpacity>
            
            <Text style={styles.footer}>Empowering farmers through smart technology</Text>
          </View>

        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  overlay: { ...StyleSheet.absoluteFillObject },
  safeArea: { flex: 1 },
  
  contentContainer: {
    flex: 1,
    paddingHorizontal: 32,
    justifyContent: "center",
    paddingBottom: 20,
  },

  badge: {
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    marginBottom: 24,
  },
  badgeText: {
    color: "#81C784",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
  },

  headerSection: {
    marginBottom: 20,
  },
  title: {
    fontSize: 44,
    fontWeight: "900",
    color: "#FFFFFF",
    lineHeight: 48,
  },
  highlightText: {
    color: "#4CAF50",
  },
  separator: {
    width: 50,
    height: 4,
    backgroundColor: "#4CAF50",
    marginTop: 15,
    borderRadius: 2,
  },
  subtitle: {
    fontSize: 22,
    color: "#FFFFFF",
    marginTop: 15,
    fontWeight: "600",
    opacity: 0.9,
  },

  desc: {
    fontSize: 16,
    color: "#B0BEC5",
    lineHeight: 24,
    maxWidth: "90%",
    marginBottom: 40,
  },

  buttonWrapper: {
    marginTop: "auto", 
    paddingBottom: 20,
  },
  button: {
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: 25,
    paddingRight: 10,
    height: 65,
    borderRadius: 18,
    // Elevation
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  buttonText: {
    color: "#1B5E20",
    fontSize: 18,
    fontWeight: "700",
  },
  iconCircle: {
    backgroundColor: "#1B5E20",
    width: 45,
    height: 45,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  arrowIcon: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "bold",
  },
  footer: {
    textAlign: "center",
    marginTop: 20,
    color: "rgba(255,255,255,0.4)",
    fontSize: 12,
    letterSpacing: 1,
  }
});