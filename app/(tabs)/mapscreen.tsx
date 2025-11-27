import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import { router } from "expo-router";

const PARKING_BUILDINGS = [
  { id: 1, name: "Kimihurura Parking", lat: -1.9534, lon: 30.0922 },
  { id: 2, name: "Kigali Convention Parking", lat: -1.9448, lon: 30.0613 },
  { id: 3, name: "Inema Parking", lat: -1.9530, lon: 30.0850 },
];

export default function MapPage() {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedParking, setSelectedParking] = useState(null); // NEW

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("Permission denied");
        return;
      }

      let userLocation = await Location.getCurrentPositionAsync({});
      setLocation(userLocation.coords);
      setLoading(false);
    })();
  }, []);

  if (loading || !location) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {/* User current location */}
        <Marker coordinate={location} pinColor="blue" />

        {/* Parking buildings */}
        {PARKING_BUILDINGS.map((building) => (
          <Marker
            key={building.id}
            coordinate={{
              latitude: building.lat,
              longitude: building.lon,
            }}
            title={building.name}
            onPress={() => setSelectedParking(building)} // NEW
          >
            <View style={styles.parkingMarker}>
              <Text style={styles.parkingText}>P</Text>
            </View>
          </Marker>
        ))}
      </MapView>

      <View style={styles.bottomButtons}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.btnText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => {
            if (!selectedParking) {
              alert("Please select a parking building first.");
              return;
            }

            router.push({
              pathname: "/parkingspace",
              params: {
                id: selectedParking.id,
                name: selectedParking.name,
                lat: selectedParking.lat,
                lon: selectedParking.lon,
              },
            });
          }}
        >
          <Text style={styles.btnText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  parkingMarker: {
    backgroundColor: "#007bff",
    padding: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#fff",
  },
  parkingText: {
    color: "#fff",
    fontWeight: "bold",
  },
  bottomButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    position: "absolute",
    bottom: 10,
    width: "100%",
  },
  backBtn: {
    backgroundColor: "maroon",
    padding: 10,
    borderRadius: 10,
    width: "40%",
    alignItems: "center",
  },
  nextBtn: {
    backgroundColor: "green",
    padding: 10,
    borderRadius: 10,
    width: "40%",
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "bold" },
});
