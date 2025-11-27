import React, { useState, useMemo } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function ParkingPricePage() {
  const [selectedId, setSelectedId] = useState(null);
  const [showSummary, setShowSummary] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);

  // Generate time slots every 30 minutes
  const slots = useMemo(() => {
    const arr = [];
    const basePer30 = 300;
    for (let i = 1; i <= 48; i++) {
      const totalMinutes = i * 30;
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      let label = '';
      if (hours === 0) label = `${minutes} min`;
      else if (minutes === 0) label = `${hours} hr${hours > 1 ? 's' : ''}`;
      else label = `${hours} hr ${minutes} min`;

      arr.push({ id: `${i}`, label, price: basePer30 * i });
    }
    return arr;
  }, []);

  const proceedToSummary = () => {
    if (!selectedId) {
      alert('Please select a time package first');
      return;
    }
    const slot = slots.find((s) => s.id === selectedId);
    setSelectedSlot(slot);
    setShowSummary(true);
  };

  const continueToPayment = () => {
    setShowSummary(false);
    router.push('./payment');
  };

  const renderCard = ({ item }) => {
    const isSelected = selectedId === item.id;
    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => setSelectedId(item.id)}
        style={[styles.card, isSelected && styles.cardSelected]}
      >
        <Text style={styles.timeText}>{item.label}</Text>
        <View style={styles.cardBody}>
          <Text style={styles.priceText}>{item.price.toLocaleString()} RWF</Text>
          <Text style={styles.perNote}>Payable for {item.label}</Text>
        </View>
        <Text style={styles.footerHint}>{isSelected ? 'Selected' : 'Tap to select'}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Top Back Button */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backIcon}>
          <Ionicons name="chevron-back" size={28} color="#0b6b2f" />
        </TouchableOpacity>
        <Text style={styles.topTitle}>Pricing</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Pay-As-You-Park</Text>
        <Text style={styles.subtitle}>Uniform pricing for all users</Text>

        <Text style={styles.infoText}>
          30 minutes = 300 RWF (continues every 30 minutes up to 24 hours)
        </Text>

        <FlatList
          data={slots}
          renderItem={renderCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
        />

        <TouchableOpacity style={styles.payBtn} onPress={proceedToSummary}>
          <Text style={styles.payBtnText}>Proceed to Payment</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={showSummary} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Payment Summary</Text>

            <Text style={styles.modalText}>Time: {selectedSlot?.label}</Text>
            <Text style={styles.modalText}>
              Amount: {selectedSlot?.price.toLocaleString()} RWF
            </Text>

            <TouchableOpacity
              style={styles.confirmBtn}
              onPress={continueToPayment}
            >
              <Text style={styles.confirmText}>Continue</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setShowSummary(false)}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// STYLES
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8fff8' },

  topBar: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#f8fff8',
  },

  backIcon: { padding: 5 },

  topTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0b6b2f',
  },

  container: { padding: 16, alignItems: 'center' },

  title: { fontSize: 28, fontWeight: '700', marginBottom: 4, color: '#0b6b2f' },

  subtitle: { fontSize: 14, color: '#2b7f3a', marginBottom: 12 },

  infoText: { color: '#4b6b4a', marginBottom: 12, textAlign: 'center' },

  list: { paddingBottom: 40 },

  columnWrapper: { justifyContent: 'space-between', marginBottom: 12 },

  card: {
    backgroundColor: 'white',
    width: '48%',
    borderRadius: 14,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#e6f3ea',
    alignItems: 'center',
  },

  cardSelected: {
    borderColor: '#0b6b2f',
    shadowOpacity: 0.12,
    transform: [{ translateY: -4 }],
  },

  timeText: { color: '#2b7f3a', fontWeight: '700', fontSize: 16 },

  cardBody: { alignItems: 'center', marginVertical: 8 },

  priceText: { fontSize: 20, fontWeight: '800', color: '#0b6b2f' },

  perNote: { fontSize: 12, color: '#5c7f5e', marginTop: 4 },

  footerHint: { marginTop: 6, fontSize: 12, color: '#6b8a6b' },

  payBtn: {
    backgroundColor: '#0b6b2f',
    padding: 16,
    width: '90%',
    borderRadius: 14,
    marginTop: 20,
  },
  payBtnText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalCard: {
    width: '85%',
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 18,
    alignItems: 'center',
  },

  modalTitle: { fontSize: 22, fontWeight: '800', marginBottom: 12, color: '#0b6b2f' },

  modalText: { fontSize: 16, marginVertical: 6, color: '#2b7f3a' },

  confirmBtn: {
    backgroundColor: '#0b6b2f',
    padding: 14,
    borderRadius: 12,
    width: '100%',
    marginTop: 20,
  },
  confirmText: { color: 'white', textAlign: 'center', fontSize: 16, fontWeight: '700' },

  cancelBtn: {
    backgroundColor: '#cccccc',
    padding: 14,
    borderRadius: 12,
    width: '100%',
    marginTop: 10,
  },
  cancelText: { textAlign: 'center', fontWeight: '600' },
});
