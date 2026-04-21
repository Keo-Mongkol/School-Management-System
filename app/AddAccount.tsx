import { Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React from 'react';
import { Dimensions, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const AddAccount = () => {
  const formFields = [
    { label: 'Full Name', placeholder: 'Enter Something...' },
    { label: 'Email', placeholder: 'Enter Something...' },
    { label: 'Class', placeholder: 'Enter Something...' },
    { label: 'Section', placeholder: 'Enter Something...' },
    { label: 'Roll No.', placeholder: 'Enter Something...' },
    { label: 'Email', placeholder: 'Enter Something...' }, // Based on your image repeat
  ];

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={{ flex: 1 }}
    >
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Stack.Screen options={{ headerTitle: '', headerTransparent: true, headerTintColor: '#fff' }} />

        {/* Teal Header with "Add Photo" Circle */}
        <View style={styles.headerTeal}>
          <View style={styles.photoCircle}>
            <Ionicons name="add" size={50} color="#ccc" />
            <Text style={styles.addPhotoText}>Add Photo</Text>
          </View>
        </View>

        <View style={styles.formContainer}>
          {formFields.map((field, index) => (
            <View key={index} style={styles.inputGroup}>
              <Text style={styles.label}>{field.label}</Text>
              <TextInput 
                style={styles.input} 
                placeholder={field.placeholder} 
                placeholderTextColor="#999"
              />
            </View>
          ))}

          {/* Add to Contact Button */}
          <TouchableOpacity style={styles.submitButton}>
            <Text style={styles.submitButtonText}>Add to contact</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  headerTeal: {
    backgroundColor: '#26C49F',
    height: width * 0.5,
    borderBottomLeftRadius: width * 0.5,
    borderBottomRightRadius: width * 0.5,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  photoCircle: {
    width: width * 0.4,
    height: width * 0.4,
    borderRadius: (width * 0.4) / 2,
    backgroundColor: '#fff',
    borderWidth: 3,
    borderColor: '#26C49F',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: -width * 0.2,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
  },
  addPhotoText: { color: '#26C49F', fontSize: 14, marginTop: -5 },
  formContainer: { marginTop: width * 0.25, paddingHorizontal: 25, paddingBottom: 40 },
  inputGroup: { marginBottom: 15 },
  label: { fontSize: 15, color: '#333', marginBottom: 8, fontWeight: '500' },
  input: {
    borderWidth: 1.5,
    borderColor: '#4A69FF', // Brighter blue to match your image
    borderRadius: 5,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    color: '#000',
  },
  submitButton: {
    backgroundColor: '#0e46b4',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },
  submitButtonText: { color: '#fff', fontSize: 18, fontWeight: '500' },
});

export default AddAccount;