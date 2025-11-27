import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { router } from "expo-router";

// Local parking data
const PARKING_DATA = {
  Gasabo: {
    "Inema Building": ["Floor 1", "Floor 2", "Floor 3", "Floor 4"],
    "Kigali Height BUilding": ["Floor 1", "Floor 2", "Floor 3", "Floor 4"],
    "Kigali Convection Center":["Floor 1", "Floor 2", "Floor 3", "Floor 4"],
    "Simba Gishushu": ["Floor 1", "Floor 2", "Floor 3", "Floor 4"],
    "Kimihura Parking space": ["Floor 1", "Floor 2", "Floor 3", "Floor 4"],
  },

  Kicukiro: {
    Sportview: ["Floor 1", "Floor 2", "Floor 3", "Floor 4"],
    "Ahava Building": ["Floor 1", "Floor 2", "Floor 3", "Floor 4"],
    "UBUMUNTU Building": ["Floor 1", "Floor 2", "Floor 3", "Floor 4"],
    "DMC Building": ["Floor 1", "Floor 2", "Floor 3", "Floor 4"],
    "Kicukiro Center Modern Market":["Floor 1", "Floor 2", "Floor 3", "Floor 4"],
  },

  Nyarugenge: {
    "CHIC Building": ["Floor 1", "Floor 2", "Floor 3", "Floor 4"],
    "UTC Building": ["Floor 1", "Floor 2", "Floor 3", "Floor 4"],
    "MIC Building": ["Floor 1", "Floor 2", "Floor 3", "Floor 4"],
    "MAKUZA PLAZA": ["Floor 1", "Floor 2", "Floor 3", "Floor 4"],
    "NORSKEEN Building": ["Floor 1", "Floor 2","Floor 3", "Floor 4"],
    "BK Building": ["Underground floor 1"],
  },
};

// Generate 10 slots
const generateSlots = () => {
  return Array.from({ length: 10 }, (_, i) => ({
    number: i + 1,
    label: `Slot ${i + 1}`,
    status: Math.random() > 0.5 ? "Available" : "Occupied",
  }));
};

export default function ParkingSpace() {
  const [district, setDistrict] = useState(null);
  const [building, setBuilding] = useState(null);
  const [floor, setFloor] = useState(null);

  const resetBelowDistrict = () => {
    setBuilding(null);
    setFloor(null);
  };

  const resetBelowBuilding = () => {
    setFloor(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Parking Space</Text>

      <ScrollView>
        <Text style={styles.section}>1. Select District</Text>
        <View style={styles.btnGroup}>
          {Object.keys(PARKING_DATA).map((d) => (
            <TouchableOpacity
              key={d}
              style={[styles.btn, district === d && styles.selectedBtn]}
              onPress={() => {
                setDistrict(d);
                resetBelowDistrict();
              }}
            >
              <Text style={styles.btnText}>{d}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {district && (
          <>
            <Text style={styles.section}>2. Select Building</Text>
            <View style={styles.btnGroup}>
              {Object.keys(PARKING_DATA[district]).map((b) => (
                <TouchableOpacity
                  key={b}
                  style={[styles.btn, building === b && styles.selectedBtn]}
                  onPress={() => {
                    setBuilding(b);
                    resetBelowBuilding();
                  }}
                >
                  <Text style={styles.btnText}>{b}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {building && (
          <>
            <Text style={styles.section}>3. Select Floor</Text>
            <View style={styles.btnGroup}>
              {PARKING_DATA[district][building].map((f) => (
                <TouchableOpacity
                  key={f}
                  style={[styles.btn, floor === f && styles.selectedBtn]}
                  onPress={() => setFloor(f)}
                >
                  <Text style={styles.btnText}>{f}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}
      </ScrollView>

      {/* Next Button */}
      <View style={styles.bottomButtons}>
        <TouchableOpacity
          style={[
            styles.nextBtn,
            !(district && building && floor) && { backgroundColor: "gray" },
          ]}
          disabled={!(district && building && floor)}
          onPress={() =>
            router.push({
              pathname: "/parkingstatus",
              params: {
                district,
                building,
                floor,
                slots: JSON.stringify(generateSlots()),
              },
            })
          }
        >
          <Text style={styles.bottomBtnText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f4fff4" },
  title: { fontSize: 28, fontWeight: "bold", color: "green", textAlign: "center", marginBottom: 20 },
  section: { fontSize: 18, fontWeight: "bold", marginVertical: 10, color: "green" },

  btnGroup: { flexDirection: "row", flexWrap: "wrap" },
  btn: {
    backgroundColor: "white",
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "green",
    margin: 5,
  },
  selectedBtn: { backgroundColor: "green" },
  btnText: { color: "black", fontWeight: "bold" },

  bottomButtons: { marginTop: 15 },
  nextBtn: {
    backgroundColor: "green",
    paddingVertical: 14,
    alignItems: "center",
    borderRadius: 12,
  },
  bottomBtnText: { color: "white", fontSize: 18, fontWeight: "bold" },
});
