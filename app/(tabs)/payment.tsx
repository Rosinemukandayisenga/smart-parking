import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import QRCode from "react-native-qrcode-svg";

export default function PaymentPage() {
  const { amount, momo, account } = useLocalSearchParams();

  const [timeLeft, setTimeLeft] = useState(300); // 5 min
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      setExpired(true);
      return;
    }

    const interval = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const qrData = JSON.stringify({ amount, momo, account, expiresAt: Date.now() + timeLeft * 1000 });

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Payment Details</Text>
        <Text style={styles.subtitle}>Scan the QR code to proceed</Text>

        {!expired ? (
          <QRCode value={qrData} size={180} />
        ) : (
          <Text style={styles.expired}>QR Code Expired</Text>
        )}

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>Amount: {amount} RWF</Text>
          <Text style={styles.infoText}>Momo Number: {momo}</Text>
          <Text style={styles.infoText}>Account Number: {account}</Text>
        </View>

        {!expired ? (
          <Text style={styles.timer}>Expires in: {Math.floor(timeLeft / 60)}:{("0" + (timeLeft % 60)).slice(-2)}</Text>
        ) : (
          <TouchableOpacity style={styles.renewBtn} onPress={() => { setTimeLeft(300); setExpired(false); }}>
            <Text style={styles.renewText}>Generate New QR Code</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e8f5e9",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "90%",
    backgroundColor: "white",
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1b5e20",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: "#4caf50",
    marginBottom: 15,
  },
  expired: {
    fontSize: 20,
    fontWeight: "bold",
    color: "red",
    marginVertical: 20,
  },
  infoBox: {
    marginTop: 20,
    backgroundColor: "#c8e6c9",
    padding: 12,
    borderRadius: 12,
    width: "100%",
  },
  infoText: {
    fontSize: 16,
    color: "#1b5e20",
    marginVertical: 3,
    textAlign: "center",
  },
  timer: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#2e7d32",
    marginTop: 18,
  },
  renewBtn: {
    backgroundColor: "#1b5e20",
    padding: 14,
    borderRadius: 12,
    width: "100%",
    marginTop: 20,
  },
  renewText: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    fontWeight: "700",
  },
  backBtn: {
    backgroundColor: "#4caf50",
    padding: 14,
    borderRadius: 12,
    width: "100%",
    marginTop: 15,
  },
  backText: {
    color: "white",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },
});
