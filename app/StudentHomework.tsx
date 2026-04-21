import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const StudentHomework = () => {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <MaterialCommunityIcons name="library-books" size={40} color="#fff" />
          <Text style={styles.headerTitle}>HOMEWORK</Text>
        </View>
      </View>

      <View style={styles.content}>
        {/* Homework File Info */}
        <Text style={styles.fileNameText}>
          Math_2078/4/8{"<homework file name>"}
        </Text>

        {/* Gray Preview Area */}
        <View style={styles.previewBox} />

        {/* Download Button */}
        <TouchableOpacity style={styles.downloadButton}>
          <Text style={styles.downloadButtonText}>Download your homework</Text>
        </TouchableOpacity>
      </View>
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
    fontSize: 28,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  content: {
    padding: 25,
    flex: 1,
  },
  fileNameText: {
    color: '#0e46b4',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 20,
  },
  previewBox: {
    height: width * 0.5,
    backgroundColor: '#cccccc', // Gray area from the design
    borderRadius: 4,
    marginBottom: 30,
  },
  downloadButton: {
    backgroundColor: '#0e46b4',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    width: '100%',
  },
  downloadButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default StudentHomework;