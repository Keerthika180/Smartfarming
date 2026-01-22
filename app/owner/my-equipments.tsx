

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
  Image,
} from "react-native";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";

import { useEquipments } from "../../src/context/EquipmentContext";

export default function MyEquipments() {
  const router = useRouter();
  const { equipments, deleteEquipment, updateEquipment } = useEquipments();

  const [editItem, setEditItem] = useState<any>(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editImage, setEditImage] = useState<string | null>(null);

  /* Ask gallery permission once */
  useEffect(() => {
    ImagePicker.requestMediaLibraryPermissionsAsync();
  }, []);

  const openEdit = (item: any) => {
    setEditItem(item);
    setName(item.name);
    setPrice(item.price.replace("₹", "").replace("/day", ""));
    setEditImage(item.image);
  };

  const pickEditImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      setEditImage(result.assets[0].uri);
    }
  };

  const saveEdit = () => {
    if (!name || !price || !editImage) {
      alert("Fill all fields and update image");
      return;
    }

    updateEquipment({
      ...editItem,
      name,
      price: `₹${price}/day`,
      image: editImage,
    });

    setEditItem(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
            <MaterialCommunityIcons
              name="arrow-left"
              size={24}
              color="#1B5E20"
            />
          </TouchableOpacity>
          <Text style={styles.headerText}>My Equipments</Text>
          <View style={{ width: 40 }} />
        </View>

        {equipments.length === 0 ? (
          /* Empty State */
          <View style={styles.emptyState}>
            <MaterialCommunityIcons
              name="tractor-variant"
              size={80}
              color="#C8E6C9"
            />
            <Text style={styles.emptyText}>No equipment added yet</Text>
            <TouchableOpacity
              onPress={() => router.push("/owner/machine-categories")}
            >
              <Text style={styles.addNowText}>Add your first machine</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={equipments}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
            renderItem={({ item }) => (
              <View style={styles.card}>
                {/* Image */}
                <Image
                  source={{ uri: item.image }}
                  style={styles.equipmentImage}
                />

                <View style={styles.cardInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPrice}>{item.price}</Text>

                  <View style={styles.categoryBadge}>
                    <Text style={styles.categoryText}>{item.category}</Text>
                  </View>

                  <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>{item.status}</Text>
                  </View>
                </View>

                {/* Actions */}
                <View style={styles.actionColumn}>
                  <TouchableOpacity
                    style={styles.editBtn}
                    onPress={() => openEdit(item)}
                  >
                    <MaterialCommunityIcons
                      name="pencil-outline"
                      size={20}
                      color="#1565C0"
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.deleteBtn}
                    onPress={() => deleteEquipment(item.id)}
                  >
                    <MaterialCommunityIcons
                      name="trash-can-outline"
                      size={20}
                      color="#D32F2F"
                    />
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
                <Text style={styles.modalTitle}>Update Equipment</Text>
                <TouchableOpacity onPress={() => setEditItem(null)}>
                  <MaterialCommunityIcons
                    name="close"
                    size={24}
                    color="#666"
                  />
                </TouchableOpacity>
              </View>

              {/* Image Edit */}
              <TouchableOpacity
                style={styles.editImageBox}
                onPress={pickEditImage}
                activeOpacity={0.8}
              >
                {editImage ? (
                  <Image
                    source={{ uri: editImage }}
                    style={styles.editImage}
                  />
                ) : (
                  <>
                    <MaterialCommunityIcons
                      name="camera-plus"
                      size={28}
                      color="#2E7D32"
                    />
                    <Text style={styles.editImageText}>Change Image</Text>
                  </>
                )}
              </TouchableOpacity>

              <Text style={styles.inputLabel}>Equipment Name</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
              />

              <Text style={styles.inputLabel}>Price per day (₹)</Text>
              <TextInput
                style={styles.input}
                value={price}
                onChangeText={setPrice}
                keyboardType="number-pad"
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

/* ================= STYLES ================= */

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

  emptyState: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { fontSize: 16, color: "#666", marginTop: 15 },
  addNowText: {
    fontSize: 16,
    color: "#2E7D32",
    fontWeight: "800",
    marginTop: 8,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 15,
    marginBottom: 15,
    flexDirection: "row",
    elevation: 3,
  },

  equipmentImage: {
    width: 90,
    height: 90,
    borderRadius: 16,
    marginRight: 15,
  },

  cardInfo: { flex: 1 },
  itemName: { fontSize: 17, fontWeight: "800", color: "#333" },
  itemPrice: {
    fontSize: 14,
    color: "#2E7D32",
    fontWeight: "700",
    marginTop: 2,
  },

  categoryBadge: {
    backgroundColor: "#E3F2FD",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: "flex-start",
    marginTop: 6,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#1565C0",
  },

  statusBadge: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: "flex-start",
    marginTop: 6,
  },
  statusText: {
    fontSize: 11,
    color: "#2E7D32",
    fontWeight: "800",
    textTransform: "uppercase",
  },

  actionColumn: { justifyContent: "space-between" },
  editBtn: { backgroundColor: "#E3F2FD", padding: 10, borderRadius: 12 },
  deleteBtn: { backgroundColor: "#FFEBEE", padding: 10, borderRadius: 12 },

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
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  modalTitle: { fontSize: 20, fontWeight: "900", color: "#1B5E20" },

  editImageBox: {
    height: 140,
    borderRadius: 20,
    backgroundColor: "#F5F7F5",
    borderWidth: 1,
    borderColor: "#E0EADD",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  editImage: {
    width: "100%",
    height: "100%",
    borderRadius: 20,
  },
  editImageText: {
    marginTop: 8,
    color: "#2E7D32",
    fontWeight: "700",
  },

  inputLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#666",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#F5F7F5",
    borderRadius: 14,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
  },
  saveButton: {
    backgroundColor: "#2E7D32",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  saveButtonText: { color: "#FFF", fontSize: 16, fontWeight: "800" },
});