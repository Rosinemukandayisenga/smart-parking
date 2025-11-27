import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { router } from "expo-router";

export default function ParkingSlots() {
  const [slots, setSlots] = useState([
    { id: 1, status: "free" },
    { id: 2, status: "occupied" },
    { id: 3, status: "free" },
    { id: 4, status: "occupied" },
  ]);

  return (
    <View style={styles.pageContainer}>
      <ScrollView contentContainerStyle={styles.container}>

        <Text style={styles.title}>Parking Slot Status</Text>

        {slots.map((slot) => (
          <View
            key={slot.id}
            style={[
              styles.card,
              slot.status === "free" ? styles.freeCard : styles.occupiedCard,
            ]}
          >
            <Text style={styles.cardText}>Slot {slot.id}</Text>
            <Text style={styles.statusText}>
              {slot.status === "free" ? "Available" : "Occupied"}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Footer Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.nextButton} onPress={() => router.push("./parkingprice")}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pageContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },

  container: {
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    width: "90%",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: "center",
    elevation: 4,
  },

  freeCard: {
    backgroundColor: "#28A745", // Green
  },

  occupiedCard: {
    backgroundColor: "#DC3545", // Red
  },

  cardText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },

  statusText: {
    fontSize: 16,
    color: "white",
    marginTop: 5,
  },

  footer: {
    width: "100%",
    padding: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f8f8f8",
  },

  backButton: {
    backgroundColor: "#6c757d",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },

  nextButton: {
    backgroundColor: "#28A745",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
  },
});
