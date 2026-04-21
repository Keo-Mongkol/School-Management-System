import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width } = Dimensions.get('window');

const ExamRoutineScreen = () => {
  // Mock data for the routine
  const routineData = [
    { date: '12/12/21', subject: 'Mathematics' },
    { date: '13/12/21', subject: 'Science' },
    { date: '14/12/21', subject: 'English' },
    { date: '15/12/21', subject: 'Social Studies' },
    { date: '16/12/21', subject: 'Computer' },
    { date: '17/12/21', subject: 'Nepali' },
  ];

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Main Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <MaterialCommunityIcons name="format-list-bulleted" size={32} color="#fff" />
          <Text style={styles.headerTitle}>EXAM ROUTINE</Text>
        </View>
      </View>

      {/* Class & General Info Bar */}
      <View style={styles.infoBar}>
        <Text style={styles.infoText}>Class : <Text style={styles.infoValue}>3 A</Text></Text>
        <Text style={styles.infoText}>Terminal: <Text style={styles.infoValue}>First</Text></Text>
      </View>

      {/* Table Headers */}
      <View style={styles.tableHeader}>
        <Text style={styles.columnLabel}>Date</Text>
        <Text style={[styles.columnLabel, { flex: 2 }]}>Subject Name</Text>
      </View>

      {/* Routine List */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {routineData.map((item, index) => (
          <View key={index} style={styles.row}>
            <Text style={styles.dateText}>{item.date}</Text>
            <Text style={styles.subjectText}>{item.subject}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Footer Bar */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Subject</Text>
        <Text style={styles.footerText}>Class</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { 
    backgroundColor: '#0e46b4', 
    paddingTop: 50, 
    paddingBottom: 20, 
    alignItems: 'center' 
  },
  headerContent: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginLeft: 10 },
  
  infoBar: { 
    backgroundColor: '#4A69FF', 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20, 
    paddingVertical: 12 
  },
  infoText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  infoValue: { fontWeight: 'normal' },

  tableHeader: { 
    backgroundColor: '#6A89FF', 
    flexDirection: 'row', 
    paddingVertical: 8, 
    paddingHorizontal: 15 
  },
  columnLabel: { flex: 1, color: '#fff', fontWeight: 'bold', textAlign: 'center' },

  row: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingVertical: 15, 
    paddingHorizontal: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee' 
  },
  dateText: { flex: 1, fontSize: 16, color: '#333', textAlign: 'center' },
  subjectText: { flex: 2, fontSize: 16, color: '#333', paddingLeft: 20 },

  footer: {
    backgroundColor: '#0e46b4',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
  },
  footerText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});

export default ExamRoutineScreen;