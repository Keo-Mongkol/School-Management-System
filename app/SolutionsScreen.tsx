import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const SolutionsScreen = () => {
  const [details, setDetails] = useState('');

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Blue Header Section */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <MaterialCommunityIcons name="lightbulb-on" size={40} color="#fff" />
          <Text style={styles.headerTitle}>SOLUTIONS</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.questionNumber}>Question #1</Text>
        
        <Text style={styles.description}>
          The standard Lorem Ipsum passage "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua?"
        </Text>

        <Text style={styles.label}>Enter Details</Text>
        
        {/* Detail Input Area */}
        <TextInput
          style={styles.textArea}
          multiline={true}
          numberOfLines={8}
          value={details}
          onChangeText={setDetails}
          textAlignVertical="top"
        />

        {/* Upload File Button */}
        <TouchableOpacity style={styles.uploadButton}>
          <Text style={styles.uploadText}>Upload File</Text>
        </TouchableOpacity>

        {/* Send Button */}
        <TouchableOpacity style={styles.sendButton}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    backgroundColor: '#0e46b4',
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: 'center',
  },
  headerContent: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  content: { padding: 25 },
  questionNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
  },
  description: {
    fontSize: 15,
    color: '#333',
    lineHeight: 22,
    marginBottom: 25,
  },
  label: { fontSize: 18, color: '#000', marginBottom: 10 },
  textArea: {
    borderWidth: 1.5,
    borderColor: '#4A69FF',
    borderRadius: 8,
    padding: 15,
    height: 250,
    fontSize: 16,
  },
  uploadButton: {
    backgroundColor: '#0e46b4',
    width: 140,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 15,
    alignItems: 'center',
  },
  uploadText: { color: '#fff', fontSize: 14, fontWeight: '500' },
  sendButton: {
    backgroundColor: '#0e46b4',
    paddingVertical: 15,
    borderRadius: 15,
    marginTop: 50,
    alignItems: 'center',
  },
  sendText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
});

export default SolutionsScreen;