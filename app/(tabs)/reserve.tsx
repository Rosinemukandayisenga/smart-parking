import React, { useState } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView,
} from "react-native";
import CheckBox from "@react-native-community/checkbox";  // ✅ FIXED IMPORT
import { router } from "expo-router";

export default function ReservationPage() {
  const [clientName, setClientName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [arrivalTime, setArrivalTime] = useState("");
  const [timeToSpend, setTimeToSpend] = useState("");
  const [slots, setSlots] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleNext = () => {
    if (!clientName || !phone || !location || !arrivalTime || !timeToSpend || !slots) {
      alert("Please fill all fields");
      return;
    }

    if (!acceptedTerms) {
      alert("You must accept the terms and conditions to proceed.");
      return;
    }

    router.push({
      pathname: "/parkingprice",
      params: {
        clientName,
        phone,
        location,
        arrivalTime,
        timeToSpend,
        slots,
      },
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.centered}>
      <View style={styles.card}>
        <Text style={styles.title}>Reserve your Slot</Text>

        <TextInput
          style={styles.input}
          placeholder="Client Name"
          value={clientName}
          onChangeText={setClientName}
        />

        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          keyboardType="number-pad"
          maxLength={10}
          value={phone}
          onChangeText={setPhone}
        />

        <TextInput
          style={styles.input}
          placeholder="Your Location"
          value={location}
          onChangeText={setLocation}
        />

        <TextInput
          style={styles.input}
          placeholder="Arrival Time (HH:MM)"
          value={arrivalTime}
          onChangeText={setArrivalTime}
        />

        <TextInput
          style={styles.input}
          placeholder="Time to Spend (hours)"
          keyboardType="numeric"
          value={timeToSpend}
          onChangeText={setTimeToSpend}
        />

        <TextInput
          style={styles.input}
          placeholder="Number of Slots"
          keyboardType="numeric"
          value={slots}
          onChangeText={setSlots}
        />

        {/* Terms & Conditions Card */}
        <View style={styles.termsCard}>
          <Text style={styles.termsTitle}>Terms & Conditions</Text>

          <ScrollView style={styles.termsScroll}>
            <Text style={styles.termsText}>
              1. You must pay immediately after reserving to secure your slot.{"\n\n"}
              2. Parking in a different location than the one registered will result in DOUBLE charges.{"\n\n"}
              3. Only park in spaces corresponding to the selected system.{"\n\n"}
              4. Violating rules may lead to cancellation without refund.{"\n\n"}
              5. Report disputes within 24 hours.
            </Text>
          </ScrollView>

          <View style={styles.checkboxContainer}>
            <CheckBox
              value={acceptedTerms}
              onValueChange={setAcceptedTerms}
              tintColors={{ true: "#2ecc71", false: "#7f8c8d" }}
            />

            <Text style={styles.checkboxLabel}>I accept the Terms & Conditions</Text>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttons}>
          <TouchableOpacity 
            style={styles.backBtn} 
            onPress={() => router.push("/index")}
          >
            <Text style={styles.btnText}>Back</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.nextBtn, !acceptedTerms && styles.disabledBtn]}
            onPress={handleNext}
            disabled={!acceptedTerms}
          >
            <Text style={styles.btnText}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centered: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e8f5e9",
    padding: 20,
  },

  card: {
    width: "100%",
    backgroundColor: "white",
    padding: 25,
    borderRadius: 18,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2ecc71",
    textAlign: "center",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#2ecc71",
    padding: 14,
    borderRadius: 12,
    marginVertical: 8,
    backgroundColor: "#f9fff9",
  },

  termsCard: {
    backgroundColor: "#f1fff4",
    borderColor: "#2ecc71",
    borderWidth: 1,
    borderRadius: 12,
    padding: 15,
    marginVertical: 15,
  },

  termsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#27ae60",
    marginBottom: 8,
  },

  termsScroll: {
    maxHeight: 120,
    marginBottom: 10,
  },

  termsText: {
    fontSize: 14,
    color: "#34495e",
    lineHeight: 20,
  },

  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  checkboxLabel: {
    marginLeft: 8,
    fontSize: 14,
    color: "#34495e",
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  backBtn: {
    backgroundColor: "#7f8c8d",
    padding: 15,
    borderRadius: 12,
    width: "47%",
  },

  nextBtn: {
    backgroundColor: "#2ecc71",
    padding: 15,
    borderRadius: 12,
    width: "47%",
  },

  disabledBtn: {
    backgroundColor: "#95d7a7",
  },

  btnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});
