import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function StudentResultDetail() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.header}>
        <MaterialCommunityIcons name="file-certificate" size={32} color="#fff" />
        <Text style={styles.headerText}>RESULT</Text>
      </View>

      <View style={styles.infoBar}>
        <Text style={styles.infoText}>Term : First</Text>
        <Text style={styles.infoText}>Date: 12/12/21</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.descriptionHeader}>Description</Text>
        <Text style={styles.descriptionBody}>
          The standard Lorem Ipsum passage. "Lorem ipsum dolor sit amet, consectetur adipiscing elit, 
          sed do eiusmod tempor incididunt ut labore et dolore magna aliqua?"
        </Text>

        <View style={styles.imagePlaceholder} />

        <TouchableOpacity style={styles.downloadButton}>
          <Text style={styles.downloadText}>Download your result</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { backgroundColor: '#0e46b4', paddingTop: 50, paddingBottom: 20, alignItems: 'center', flexDirection: 'row', justifyContent: 'center' },
  headerText: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginLeft: 10 },
  infoBar: { backgroundColor: '#4b73ff', flexDirection: 'row', justifyContent: 'space-between', padding: 15 },
  infoText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  content: { padding: 20 },
  descriptionHeader: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  descriptionBody: { fontSize: 16, color: '#333', lineHeight: 22, marginBottom: 20 },
  imagePlaceholder: { height: 200, backgroundColor: '#ccc', borderRadius: 10, marginBottom: 30 },
  downloadButton: { backgroundColor: '#0e46b4', padding: 15, borderRadius: 10, alignItems: 'center' },
  downloadText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});