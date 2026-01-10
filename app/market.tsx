import { View, Text, StyleSheet } from "react-native";

export default function MarketScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Market</Text>
      <Text style={styles.text}>
        Farmers can post crop availability and buyers can send inquiries.
      </Text>
      <Text style={styles.note}>
        (Demo module – backend integration planned)
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F8E9",
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1B5E20",
    marginBottom: 10,
  },
  text: {
    fontSize: 14,
    color: "#555",
  },
  note: {
    marginTop: 10,
    fontSize: 12,
    color: "#888",
  },
});
