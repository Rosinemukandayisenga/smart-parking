import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useSearchParams } from "expo-router";

export default function EditPage() {
  const { index, car } = useSearchParams();
  const parsedCar = JSON.parse(car);

  const [plate, setPlate] = useState(parsedCar.plate);
  const [owner, setOwner] = useState(parsedCar.owner);
  const [phone, setPhone] = useState(parsedCar.phone);
  const [model, setModel] = useState(parsedCar.model);

  const saveEdit = async () => {
    if (!plate || !owner || !phone || !model) {
      alert("All fields are required!");
      return;
    }
    if (phone.length !== 10) {
      alert("Phone number must be 10 digits!");
      return;
    }

    const existing = await AsyncStorage.getItem("cars");
    const cars = existing ? JSON.parse(existing) : [];
    cars[index] = { plate, owner, phone, model };
    await AsyncStorage.setItem("cars", JSON.stringify(cars));

    Alert.alert("Success", "Car updated successfully", [{ text: "OK", onPress: () => router.back() }]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Edit Car</Text>

      <TextInput style={styles.input} placeholder="Car Plate" value={plate} onChangeText={setPlate} />
      <TextInput style={styles.input} placeholder="Owner Name" value={owner} onChangeText={setOwner} />
      <TextInput style={styles.input} placeholder="Phone" value={phone} keyboardType="numeric" onChangeText={setPhone} />
      <TextInput style={styles.input} placeholder="Car Model" value={model} onChangeText={setModel} />

      <TouchableOpacity style={styles.button} onPress={saveEdit}>
        <Text style={styles.btnText}>Save Changes</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:"#f4fff4"},
  header:{fontSize:28,fontWeight:"bold",color:"green",marginBottom:20,textAlign:"center"},
  input:{height:55,borderWidth:1,borderColor:"green",borderRadius:10,paddingHorizontal:15,fontSize:16,marginBottom:15,backgroundColor:"white"},
  button:{backgroundColor:"green",paddingVertical:15,borderRadius:12,marginTop:10},
  btnText:{color:"white",textAlign:"center",fontSize:20,fontWeight:"bold"}
});
