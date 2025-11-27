import React, { useRef, useEffect } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Image, 
  Animated 
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";   // <-- ADD ROUTER

export default function App() {
  const router = useRouter();  // <-- INITIALIZE ROUTER

  // Animation reference
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Pulse animation
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.15,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>

      {/* ------- HEADER ------- */}
      <View style={styles.header}>

        <View style={styles.headerRow}>
          <Image 
            source={require("@/assets/images/ourlogo.png")}
            style={styles.logo}
          />

          <Text style={styles.slogan}>Find your slot and park easy.</Text>

          {/* Animated Circular Icon */}
          <Animated.View style={[styles.circleIcon, { transform: [{ scale: scaleAnim }] }]}>
            <Text style={styles.circleText}>P</Text>
          </Animated.View>
        </View>

      </View>

      {/* ------- BODY ------- */}
      <View style={styles.body}>

        <Text style={styles.infoText}>New here? Create your account below</Text>

        {/* Navigate to signup */}
        <TouchableOpacity 
          style={styles.button}
          onPress={() => router.push("/signup")}   // <-- ROUTING HERE
        >
          <Ionicons name="person-add" size={22} color="#fff" />
          <Text style={styles.buttonText}>Create an Account</Text>
        </TouchableOpacity>

        {/* Navigate to login */}
        <TouchableOpacity 
          style={styles.button}
          onPress={() => router.push("/login")}   // <-- ROUTING HERE
        >
          <Ionicons name="log-in" size={22} color="#fff" />
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        {/* Navigate to register car */}
        <TouchableOpacity 
          style={styles.button}
          onPress={() => router.push("/reserve")}  // <-- ROUTING HERE
        >
          <MaterialIcons name="directions-car" size={22} color="#fff" />
          <Text style={styles.buttonText}>Reserve Slot</Text>
        </TouchableOpacity>

      </View>

      {/* ------- FOOTER ------- */}
      <View style={styles.footer}>
        <Image 
          source={require("@/assets/images/ourlogo.png")}
          style={styles.footerLogo}
        />
        
        <Text style={styles.footerText}>© 2025 All Rights Reserved</Text>
        
        <Text style={styles.footerSlogan}>Greenpark-360</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f2f2" },

  header: {
    height: 120,
    backgroundColor: "#09803fff",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  logo: {
    width: 45,
    height: 45,
    borderRadius: 10,
    backgroundColor: "#fff",
  },

  slogan: {
    fontSize: 14,
    color: "#fff",
    width: "45%",
    textAlign: "center",
    fontStyle: "italic",
  },

  circleIcon: {
    width: 65,
    height: 65,
    borderRadius: 40,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#065f2b",
    elevation: 5,
  },

  circleText: {
    fontSize: 35,
    color: "#09803fff",
    fontWeight: "bold",
  },

  body: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },

  infoText: {
    fontSize: 15,
    color: "#09803fff",
    marginBottom: 10,
    fontWeight: "600",
    fontFamily: "monospace",
  },

  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#09803fff",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    width: "80%",
    justifyContent: "center",
    gap: 10,
  },

  buttonText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "600",
    fontFamily: "monospace",
  },

  footer: {
    height: 70,
    backgroundColor: "#09803fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },

  footerLogo: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: "#fff",
  },

  footerText: { fontSize: 14, color: "#fff" },

  footerSlogan: {
    fontSize: 13,
    color: "#fff",
    fontStyle: "italic",
  },
});
