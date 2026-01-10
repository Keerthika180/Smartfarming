import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useState } from "react";
import { useEquipments } from "../../src/context/EquipmentContext";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function MyEquipments() {
  const router = useRouter();
  const { equipments, deleteEquipment, updateEquipment } = useEquipments();

  const [editItem, setEditItem] = useState<any>(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const openEdit = (item: any) => {
    setEditItem(item);
    setName(item.name);
    setPrice(item.price.replace("₹", "").replace("/day", ""));
  };

  const saveEdit = () => {
    if (!name || !price) {
      alert("Fill all fields");
      return;
    }
    updateEquipment({
      ...editItem,
      name,
      price: `₹${price}/day`,
    });
    setEditItem(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header with Back Button */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#1B5E20" />
          </TouchableOpacity>
          <Text style={styles.headerText}>My Machines</Text>
          <View style={{ width: 40 }} /> 
        </View>

        {equipments.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="package-variant" size={80} color="#C8E6C9" />
            <Text style={styles.emptyText}>No equipment found.</Text>
            <TouchableOpacity onPress={() => router.push("/owner/add-equipment")}>
              <Text style={styles.addNowText}>Add your first machine</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={equipments}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 20 }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <View style={styles.cardInfo}>
                  <View style={styles.tractorIconBox}>
                    <MaterialCommunityIcons name="tractor" size={26} color="#2E7D32" />
                  </View>
                  <View style={{ flex: 1, marginLeft: 15 }}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemPrice}>{item.price}</Text>
                    <View style={styles.statusBadge}>
                      <Text style={styles.statusText}>{item.status}</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.actionColumn}>
                  <TouchableOpacity style={styles.editBtn} onPress={() => openEdit(item)}>
                    <MaterialCommunityIcons name="pencil-outline" size={20} color="#1565C0" />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.deleteBtn} onPress={() => deleteEquipment(item.id)}>
                    <MaterialCommunityIcons name="trash-can-outline" size={20} color="#D32F2F" />
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        )}

        {/* EDIT MODAL */}
        <Modal visible={!!editItem} transparent animationType="fade">
          <KeyboardAvoidingView 
            behavior={Platform.OS === "ios" ? "padding" : "height"} 
            style={styles.modalOverlay}
          >
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Update Details</Text>
                <TouchableOpacity onPress={() => setEditItem(null)}>
                  <MaterialCommunityIcons name="close" size={24} color="#666" />
                </TouchableOpacity>
              </View>

              <Text style={styles.inputLabel}>Equipment Name</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Enter name"
              />

              <Text style={styles.inputLabel}>Price per day (₹)</Text>
              <TextInput
                style={styles.input}
                value={price}
                onChangeText={setPrice}
                keyboardType="number-pad"
                placeholder="Enter price"
              />

              <TouchableOpacity style={styles.saveButton} onPress={saveEdit}>
                <Text style={styles.saveButtonText}>Update Equipment</Text>
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F9FBF9" },
  container: { flex: 1, paddingHorizontal: 20 },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 20,
  },
  iconBtn: {
    backgroundColor: "#FFF",
    padding: 8,
    borderRadius: 12,
    elevation: 2,
  },
  headerText: { fontSize: 22, fontWeight: "900", color: "#1B5E20" },
  
  /* Empty State */
  emptyState: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { fontSize: 16, color: "#666", marginTop: 15 },
  addNowText: { fontSize: 16, color: "#2E7D32", fontWeight: "700", marginTop: 5 },

  /* Cards */
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 15,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  cardInfo: { flex: 1, flexDirection: "row", alignItems: "center" },
  tractorIconBox: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
  },
  itemName: { fontSize: 17, fontWeight: "800", color: "#333" },
  itemPrice: { fontSize: 14, color: "#2E7D32", fontWeight: "700", marginTop: 2 },
  statusBadge: {
    backgroundColor: "#E8F5E9",
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginTop: 6,
  },
  statusText: { fontSize: 11, color: "#2E7D32", fontWeight: "800", textTransform: "uppercase" },
  
  actionColumn: { gap: 10 },
  editBtn: { backgroundColor: "#E3F2FD", padding: 10, borderRadius: 12 },
  deleteBtn: { backgroundColor: "#FFEBEE", padding: 10, borderRadius: 12 },

  /* Modal Styles */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 25,
  },
  modalContent: {
    backgroundColor: "#FFF",
    borderRadius: 28,
    padding: 25,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: { fontSize: 20, fontWeight: "900", color: "#1B5E20" },
  inputLabel: { fontSize: 13, fontWeight: "700", color: "#666", marginBottom: 6, marginLeft: 4 },
  input: {
    backgroundColor: "#F5F7F5",
    borderRadius: 14,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#E0EADD",
  },
  saveButton: {
    backgroundColor: "#2E7D32",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 10,
  },
  saveButtonText: { color: "#FFF", fontSize: 16, fontWeight: "800" },
});