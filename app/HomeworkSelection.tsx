import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const HomeworkSelection = () => {
  const router = useRouter();

  // Simple dropdown component
  const DropdownField = ({ label }: { label: string }) => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity style={styles.dropdown}>
        <Text style={styles.dropdownText}>Select {label}</Text>
        <Ionicons name="caret-down" size={20} color="#26C49F" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerTitle: 'Homework', headerTintColor: '#fff', headerStyle: { backgroundColor: '#0e46b4' } }} />
      
      <View style={styles.card}>
        <View style={styles.blueBar} />
        <View style={styles.cardContent}>
          <DropdownField label="Class" />
          <DropdownField label="Section" />
          <DropdownField label="Subject" />
          
          <TouchableOpacity 
            style={styles.nextButton}
            onPress={() => router.push('/AddHomework')}
          >
            <Text style={styles.nextButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', justifyContent: 'center', alignItems: 'center' },
  card: {
    width: width * 0.85,
    backgroundColor: '#fff',
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  blueBar: { height: 12, backgroundColor: '#0e46b4' },
  cardContent: { padding: 25 },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 16, color: '#333', marginBottom: 8, fontWeight: '500' },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#e0e0e0',
    padding: 12,
    borderRadius: 5,
  },
  dropdownText: { color: '#666' },
  nextButton: {
    backgroundColor: '#0e46b4',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  nextButtonText: { color: '#fff', fontWeight: 'bold' }
});

export default HomeworkSelection;