/* ================= IMPORTS ================= */

import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  FlatList,
  StatusBar,
  Platform,
} from "react-native";
import MapView, { Marker, Region, PROVIDER_GOOGLE } from "react-native-maps";
import * as Location from "expo-location";
import { MaterialCommunityIcons } from "@expo/vector-icons";

/* ================= CONSTANTS ================= */

const { width } = Dimensions.get("window");

const INITIAL_REGION: Region = {
  latitude: 11.018,
  longitude: 76.95,
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};

/* ================= TYPES ================= */

interface Equipment {
  id: number;
  name: string;
  lat: number;
  lng: number;
  price: number;
  dist: string;
}

interface UserCoords {
  latitude: number;
  longitude: number;
}

/* ================= SCREEN ================= */

export default function Explore() {
  const mapRef = useRef<MapView | null>(null);

  const [userLocation, setUserLocation] = useState<UserCoords | null>(null);
  const [mapReady, setMapReady] = useState(false);

  const EQUIPMENTS: Equipment[] = [
    { id: 1, name: "Premium Tractor", lat: 11.018, lng: 76.95, price: 1200, dist: "1.2 km" },
    { id: 2, name: "Power Harvester", lat: 11.03, lng: 76.97, price: 2500, dist: "2.5 km" },
    { id: 3, name: "Modern Plough", lat: 11.01, lng: 76.96, price: 700, dist: "0.8 km" },
  ];

  /* -------- LOCATION -------- */

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") return;

      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const coords = {
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      };

      setUserLocation(coords);

      if (mapReady) {
        mapRef.current?.animateToRegion(
          {
            ...coords,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          },
          800
        );
      }
    })();
  }, [mapReady]);

  /* ================= UI ================= */

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      {/* MAP */}
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={INITIAL_REGION}
        onMapReady={() => setMapReady(true)}
        showsBuildings={false}
        showsPointsOfInterest={false}
      >
        {userLocation && (
          <Marker coordinate={userLocation}>
            <View style={styles.userDot}>
              <View style={styles.userDotInner} />
            </View>
          </Marker>
        )}

        {EQUIPMENTS.map((eq) => (
          <Marker
            key={eq.id}
            coordinate={{ latitude: eq.lat, longitude: eq.lng }}
            onPress={() =>
              mapRef.current?.animateToRegion(
                {
                  latitude: eq.lat,
                  longitude: eq.lng,
                  latitudeDelta: 0.01,
                  longitudeDelta: 0.01,
                },
                600
              )
            }
          >
            <View style={styles.markerContainer}>
              <Text style={styles.markerPrice}>₹{eq.price}</Text>
              <View style={styles.markerArrow} />
            </View>
          </Marker>
        ))}
      </MapView>

      {/* HEADER */}
      <View style={styles.topHeader}>
        <Text style={styles.headerTitle}>Nearby Machines</Text>
      </View>

      {/* RECENTER */}
      {userLocation && (
        <TouchableOpacity
          style={styles.recenterBtn}
          onPress={() =>
            mapRef.current?.animateToRegion({
              ...userLocation,
              latitudeDelta: 0.05,
              longitudeDelta: 0.05,
            })
          }
        >
          <MaterialCommunityIcons name="crosshairs-gps" size={24} color="#1B5E20" />
        </TouchableOpacity>
      )}

      {/* BOTTOM LIST */}
      <View style={styles.bottomSection}>
        <FlatList
          data={EQUIPMENTS}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={width * 0.8 + 20}
          decelerationRate="fast"
          contentContainerStyle={{ paddingHorizontal: 20 }}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card} activeOpacity={0.95}>
              <View style={styles.cardRow}>
                <View style={styles.iconBox}>
                  <MaterialCommunityIcons name="tractor" size={30} color="#2E7D32" />
                </View>

                <View style={styles.details}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.dist}>📍 {item.dist} away</Text>
                  <Text style={styles.price}>
                    ₹{item.price}
                    <Text style={styles.unit}> / day</Text>
                  </Text>
                </View>

                <View style={styles.bookBtn}>
                  <MaterialCommunityIcons name="chevron-right" size={24} color="#FFF" />
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  map: { flex: 1 },

  topHeader: {
    position: "absolute",
    top: Platform.OS === "ios" ? 60 : 40,
    alignSelf: "center",
    backgroundColor: "rgba(255,255,255,0.95)",
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 30,
    elevation: 8,
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#1B5E20",
  },

  recenterBtn: {
    position: "absolute",
    right: 20,
    bottom: 190,
    backgroundColor: "#FFF",
    padding: 12,
    borderRadius: 15,
    elevation: 5,
  },

  bottomSection: {
    position: "absolute",
    bottom: 30,
    width: "100%",
  },

  card: {
    backgroundColor: "#FFF",
    width: width * 0.8,
    marginRight: 15,
    borderRadius: 25,
    padding: 18,
    elevation: 12,
  },

  cardRow: { flexDirection: "row", alignItems: "center" },

  iconBox: {
    width: 60,
    height: 60,
    backgroundColor: "#E8F5E9",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },

  details: { flex: 1, marginLeft: 15 },

  name: { fontSize: 17, fontWeight: "800", color: "#1A1A1A" },
  dist: { fontSize: 12, color: "#666", marginVertical: 3 },
  price: { fontSize: 19, fontWeight: "900", color: "#2E7D32" },
  unit: { fontSize: 12, color: "#888" },

  bookBtn: {
    backgroundColor: "#1B5E20",
    width: 45,
    height: 45,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },

  userDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "rgba(25,118,210,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },

  userDotInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#1976D2",
    borderWidth: 2,
    borderColor: "#FFF",
  },

  markerContainer: {
    backgroundColor: "#1B5E20",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    alignItems: "center",
  },

  markerPrice: {
    color: "#FFF",
    fontSize: 13,
    fontWeight: "900",
  },

  markerArrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 7,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderTopColor: "#1B5E20",
    marginTop: -1,
  },
});
