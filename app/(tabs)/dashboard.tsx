import React, { useState, useCallback } from "react";
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  StyleSheet, 
  Alert, 
  TextInput 
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, router } from "expo-router";

export default function Dashboard() {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");

  // --- LOAD CARS FROM ASYNCSTORAGE ---
  const loadCars = async () => {
    try {
      const data = await AsyncStorage.getItem("cars");
      setCars(data ? JSON.parse(data) : []);
    } catch (error) {
      console.log("Error loading cars:", error);
    }
  };

  // Reload cars when the page becomes active
  useFocusEffect(
    useCallback(() => {
      loadCars();
    }, [])
  );

  // --- DELETE CAR ---
  const deleteCar = (index) => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete this car?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete", 
          style: "destructive",
          onPress: async () => {
            const updated = [...cars];
            updated.splice(index, 1);
            setCars(updated);
            try {
              await AsyncStorage.setItem("cars", JSON.stringify(updated));
            } catch (error) {
              console.log("Error saving cars:", error);
            }
          } 
        }
      ]
    );
  };

  // --- EDIT CAR ---
  const editCar = (index) => {
    const car = cars[index];
    router.push(
      `/edit?index=${index}&car=${encodeURIComponent(JSON.stringify(car))}`
    );
  };

  // --- SEARCH FILTER ---
  const filteredCars = cars.filter((c) => {
    return (
      (c.plate?.toLowerCase().includes(search.toLowerCase()) ?? false) ||
      (c.owner?.toLowerCase().includes(search.toLowerCase()) ?? false) ||
      (c.model?.toLowerCase().includes(search.toLowerCase()) ?? false)
    );
  });

  // --- RENDER SINGLE CAR ---
  const renderCar = ({ item, index }) => (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.title}>{item.plate}</Text>
        <View style={styles.actions}>
          <TouchableOpacity onPress={() => editCar(index)}>
            <Ionicons name="pencil" size={22} color="blue" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => deleteCar(index)} style={{marginLeft:15}}>
            <Ionicons name="trash" size={22} color="red" />
          </TouchableOpacity>
        </View>
      </View>
      <Text>Owner: {item.owner}</Text>
      <Text>Phone: {item.phone}</Text>
      <Text>Model: {item.model}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Registered Cars</Text>

      {/* SEARCH BAR */}
      <TextInput
        style={styles.search}
        placeholder="Search by plate, owner, model..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredCars}
        renderItem={renderCar}
        keyExtractor={(item) => item.plate ?? Math.random().toString()}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 20 }}>
            No cars registered
          </Text>
        }
      />

      {/* ADD BUTTON */}
      <TouchableOpacity 
        style={styles.addBtn}
        onPress={() => router.push("./reserve")}
      >
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>
    </View>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f4fff4" },
  header: { fontSize: 28, fontWeight: "bold", color: "green", marginBottom: 15, textAlign: "center" },
  search: { 
    borderWidth: 1, 
    borderColor: "green", 
    borderRadius: 12, 
    padding: 10, 
    marginBottom: 15, 
    backgroundColor:"white"
  },
  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  title: { fontSize: 18, fontWeight: "bold", color: "green" },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  actions: { flexDirection: "row" },
  addBtn: {
    position: "absolute",
    bottom: 25,
    right: 25,
    backgroundColor: "green",
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },
});
