import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  StatusBar,
  Dimensions
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { equipmentCategories } from "../src/data/equipments";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");
const cardWidth = (width - 48) / 2; // Screen width minus padding divided by 2

export default function CategoryScreen() {
  const { category } = useLocalSearchParams();
  const router = useRouter();

  const selected = equipmentCategories.find((c) => c.category === category);

  if (!selected) return null;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      
      {/* Sleek Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#1B5E20" />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>{category}</Text>
          <Text style={styles.countText}>{selected.data.length} Machines Available</Text>
        </View>
      </View>

      <FlatList
        data={selected.data}
        numColumns={2} // Grid Layout
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.gridContainer}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity 
            activeOpacity={0.9}
            style={styles.gridCard}
            onPress={() => router.push({
              pathname: "/booking",
              params: { name: item.name, price: item.price },
            })}
          >
            {/* Top: Image Section */}
            <View style={styles.imageSection}>
              <Image source={item.image} style={styles.gridImg} />
              <View style={styles.favBadge}>
                <MaterialCommunityIcons name="heart-outline" size={16} color="#1B5E20" />
              </View>
            </View>

            {/* Bottom: Info Section */}
            <View style={styles.infoSection}>
              <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
              
              <View style={styles.locRow}>
                <MaterialCommunityIcons name="map-marker-outline" size={12} color="#888" />
                <Text style={styles.locText} numberOfLines={1}>{item.location}</Text>
              </View>

              <View style={styles.priceRow}>
                <Text style={styles.priceVal}>{item.price}</Text>
                <TouchableOpacity style={styles.plusBtn}>
                   <MaterialCommunityIcons name="plus" size={18} color="#FFF" />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFF" },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 20, 
    gap: 15,
  },
  backBtn: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: '#F1F8E9'
  },
  headerTitle: { fontSize: 22, fontWeight: "900", color: "#1B5E20" },
  countText: { fontSize: 12, color: '#888', marginTop: -2 },

  gridContainer: { padding: 16 },
  gridCard: {
    width: cardWidth,
    backgroundColor: '#FFF',
    borderRadius: 24,
    marginBottom: 16,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    // Soft shadow
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  imageSection: {
    width: '100%',
    height: 130,
    backgroundColor: '#F9F9F9',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative'
  },
  gridImg: { width: '80%', height: '80%', resizeMode: 'contain' },
  favBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#FFF',
    padding: 6,
    borderRadius: 10,
  },
  infoSection: { padding: 12 },
  itemName: { fontSize: 14, fontWeight: "800", color: "#1A1A1A" },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 4 },
  locText: { fontSize: 11, color: '#888' },
  
  priceRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginTop: 10 
  },
  priceVal: { fontSize: 15, fontWeight: "900", color: "#2E7D32" },
  plusBtn: {
    backgroundColor: '#1B5E20',
    padding: 4,
    borderRadius: 8,
  }
});