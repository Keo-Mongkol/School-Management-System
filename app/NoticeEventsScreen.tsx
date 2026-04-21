import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const NoticeEventsScreen = () => {
  const [details, setDetails] = useState('');

  const handleSend = () => {
    console.log("Notice Sent:", details);
    // Add logic to save notice here
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Blue Header Section */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <MaterialCommunityIcons name="book-open-variant" size={36} color="#fff" />
          <Text style={styles.headerTitle}>NOTICE AND EVENTS</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>Enter Details</Text>
        
        {/* Large Text Input Area */}
        <TextInput
          style={styles.textArea}
          multiline={true}
          numberOfLines={10}
          value={details}
          onChangeText={setDetails}
          textAlignVertical="top"
        />

        {/* Upload Image Button */}
        <TouchableOpacity style={styles.uploadButton}>
          <Text style={styles.uploadText}>Upload Image</Text>
        </TouchableOpacity>

        {/* Send Button */}
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#0e46b4',
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: 'center',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  content: {
    padding: 20,
  },
  label: {
    fontSize: 18,
    color: '#000',
    marginBottom: 10,
  },
  textArea: {
    borderWidth: 1.5,
    borderColor: '#4A69FF',
    borderRadius: 8,
    padding: 15,
    height: 300,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  uploadButton: {
    backgroundColor: '#0e46b4',
    width: 150,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 15,
    alignItems: 'center',
  },
  uploadText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  sendButton: {
    backgroundColor: '#0e46b4',
    paddingVertical: 15,
    borderRadius: 15,
    marginTop: 40,
    alignItems: 'center',
  },
  sendText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default NoticeEventsScreen;