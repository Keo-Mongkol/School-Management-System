import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function StudentSolutionDetail() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.header}>
        <MaterialCommunityIcons name="file-check" size={32} color="#fff" />
        <Text style={styles.headerText}>ANSWER</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.subjectLabel}>Subject</Text>
        <Text style={styles.questionNum}>Question #1</Text>
        
        <Text style={styles.bodyText}>
          The standard Lorem Ipsum passage. "Lorem ipsum dolor sit amet, consectetur adipiscing elit, 
          sed do eiusmod tempor incididunt ut labore et dolore magna aliqua?"
        </Text>

        {/* Placeholder for long text response seen in design */}
        <View style={styles.divider} />
        <Text style={styles.bodyText}>
          Detailed explanation and solution content would go here. The design shows multiple 
          paragraphs of standard Lorem Ipsum text to represent a comprehensive answer.
        </Text>

        <TouchableOpacity style={styles.downloadBtn}>
          <Text style={styles.downloadText}>Download Answer</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { backgroundColor: '#0e46b4', paddingTop: 50, paddingBottom: 20, alignItems: 'center', flexDirection: 'row', justifyContent: 'center' },
  headerText: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginLeft: 10 },
  content: { padding: 20 },
  subjectLabel: { color: '#0e46b4', fontWeight: 'bold', fontSize: 18, marginBottom: 10 },
  questionNum: { fontWeight: 'bold', fontSize: 16, marginBottom: 10 },
  bodyText: { fontSize: 14, color: '#333', lineHeight: 20, marginBottom: 15 },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 10 },
  downloadBtn: { backgroundColor: '#0e46b4', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 30 },
  downloadText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});