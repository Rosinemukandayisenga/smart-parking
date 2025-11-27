import React, { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet 
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { router } from "expo-router";

export default function RegisterPage() {
  const [plate, setPlate] = useState("");
  const [owner, setOwner] = useState("");
  const [phone, setPhone] = useState("");
  const [model, setModel] = useState("");

  // REGISTER FUNCTION
  const handleRegister = async () => {
    if (!plate || !owner || !phone || !model) {
      alert("All fields are required!");
      return;
    }

    if (phone.length !== 10) {
      alert("Phone number must be 10 digits!");
      return;
    }

    try {
      const newCar = { plate, owner, phone, model };

      const existing = await AsyncStorage.getItem("cars");
      const cars = existing ? JSON.parse(existing) : [];

      cars.push(newCar);

      await AsyncStorage.setItem("cars", JSON.stringify(cars));

      alert("Car Registered Successfully!");

      // Redirect to mapscreen
      router.push("/mapscreen");

    } catch (error) {
      alert("Error saving data!");
    }
    // router.push('/(tabs)/reserve')
  };

  return (
    <View style={styles.container}>

      {/* BACK ICON */}
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color="green" />
      </TouchableOpacity>

      <Text style={styles.title}>GreenPark 360</Text>

      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholder="Car Plate Number"
          placeholderTextColor="#858585"
          value={plate}
          onChangeText={setPlate}
        />

        <TextInput
          style={styles.input}
          placeholder="Owner Name"
          placeholderTextColor="#858585"
          value={owner}
          onChangeText={setOwner}
        />

        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          keyboardType="numeric"
          placeholderTextColor="#858585"
          value={phone}
          onChangeText={setPhone}
        />

        <View style={styles.dropdown}>
          <Picker selectedValue={model} onValueChange={(item) => setModel(item)}>
            <Picker.Item label="Select Car Model" value="" />
            <Picker.Item label="Toyota" value="Toyota" />
            <Picker.Item label="Mercedes" value="Mercedes" />
            <Picker.Item label="Honda" value="Honda" />
            <Picker.Item label="BMW" value="BMW" />
            <Picker.Item label="Volkswagen" value="Volkswagen" />
          </Picker>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.btnText}>Register</Text>
      </TouchableOpacity>

      {/* 👉 NEW DASHBOARD BUTTON */}
      <TouchableOpacity 
        style={styles.dashboardButton} 
        onPress={() => router.push("/dashboard")}
      >
        <Text style={styles.dashboardText}>Go to Dashboard</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5fff5",
    paddingHorizontal: 25,
    paddingTop: 60,
  },
  backBtn: {
    position: "absolute",
    top: 40,
    left: 20,
    padding: 10,
  },
  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "green",
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    marginBottom: 20,
  },
  input: {
    height: 55,
    borderWidth: 1,
    borderColor: "green",
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 15,
  },
  dropdown: {
    borderWidth: 1,
    borderColor: "green",
    borderRadius: 10,
    overflow: "hidden",
    height: 55,
    justifyContent: "center",
  },
  button: {
    backgroundColor: "green",
    paddingVertical: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  btnText: {
    color: "white",
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
  },

  // NEW STYLES FOR DASHBOARD BUTTON
  dashboardButton: {
    backgroundColor: "#004d00",
    paddingVertical: 15,
    borderRadius: 12,
    marginTop: 15,
  },
  dashboardText: {
    color: "white",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});
