import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const AddHomework = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1 }}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* Blue Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <MaterialCommunityIcons name="library-books" size={40} color="#fff" />
          <Text style={styles.headerTitle}>HOMEWORK</Text>
        </View>
      </View>

      <View style={styles.form}>
        <Text style={styles.description}>
          The standard Lorem Ipsum passage "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        </Text>

        <Text style={styles.sectionTitle}>Subject</Text>

        <View style={styles.inputArea}>
          <Text style={styles.label}>Add homework</Text>
          <TextInput 
            style={styles.textInput} 
            multiline 
            numberOfLines={4}
            placeholder="Type homework details here..."
          />
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={() => setSubmitted(true)}>
          <Text style={styles.submitButtonText}>Submit</Text>
        </TouchableOpacity>

        {submitted && (
          <Text style={styles.successText}>File is uploaded successfully</Text>
        )}
      </View>

      {/* Bottom Footer Bar */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Subject</Text>
        <Text style={styles.footerText}>Subject</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { backgroundColor: '#0e46b4', paddingVertical: 30, alignItems: 'center' },
  headerContent: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: { color: '#fff', fontSize: 28, fontWeight: 'bold', marginLeft: 15 },
  form: { padding: 25, flex: 1 },
  description: { color: '#666', fontSize: 13, lineHeight: 18, marginBottom: 30 },
  sectionTitle: { color: '#0e46b4', fontSize: 22, fontWeight: 'bold', marginBottom: 30 },
  inputArea: { marginBottom: 30 },
  label: { fontSize: 18, color: '#333', marginBottom: 10 },
  textInput: {
    borderWidth: 1.5,
    borderColor: '#4A69FF',
    borderRadius: 8,
    padding: 15,
    height: 120,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#0e46b4',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  submitButtonText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  successText: { color: '#0e46b4', textAlign: 'center', marginTop: 20, fontSize: 16 },
  footer: {
    backgroundColor: '#0e46b4',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
  },
  footerText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});

export default AddHomework;