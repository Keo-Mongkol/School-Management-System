import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const AttendanceScreen = () => {
  // Mock data for student list
  const students = Array(12).fill({ name: 'Prajesh Shakya' });

  // Local state to track present/absent (for UI demonstration)
  const [attendance, setAttendance] = useState<Record<number, 'P' | 'A'>>({});

  const toggleAttendance = (index: number, status: 'P' | 'A') => {
    setAttendance(prev => ({ ...prev, [index]: status }));
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Main Blue Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <MaterialCommunityIcons name="file-document-edit" size={32} color="#fff" />
          <Text style={styles.headerTitle}>ATTENDANCE</Text>
        </View>
      </View>

      {/* Info Bar (Class & Date) */}
      <View style={styles.infoBar}>
        <Text style={styles.infoText}>Class : <Text style={styles.infoValue}>3 A</Text></Text>
        <Text style={styles.infoText}>Date: <Text style={styles.infoValue}>12/12/21</Text></Text>
      </View>

      {/* Table Header */}
      <View style={styles.tableHeader}>
        <Text style={[styles.columnLabel, { flex: 2 }]}>Student Name</Text>
        <Text style={styles.columnLabel}>Present</Text>
        <Text style={styles.columnLabel}>Absent</Text>
      </View>

      {/* Student List */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {students.map((student, index) => (
          <View key={index} style={styles.row}>
            <Text style={styles.studentName}>{student.name}</Text>
            
            {/* Present Checkbox */}
            <TouchableOpacity 
              style={styles.checkboxContainer} 
              onPress={() => toggleAttendance(index, 'P')}
            >
              <View style={[styles.checkbox, attendance[index] === 'P' && styles.checked]}>
                {attendance[index] === 'P' && <MaterialCommunityIcons name="check" size={16} color="#0e46b4" />}
              </View>
            </TouchableOpacity>

            {/* Absent Checkbox */}
            <TouchableOpacity 
              style={styles.checkboxContainer} 
              onPress={() => toggleAttendance(index, 'A')}
            >
              <View style={[styles.checkbox, attendance[index] === 'A' && styles.checked]}>
                {attendance[index] === 'A' && <MaterialCommunityIcons name="check" size={16} color="#0e46b4" />}
              </View>
            </TouchableOpacity>
          </View>
        ))}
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
    paddingVertical: 12, 
    paddingHorizontal: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee' 
  },
  studentName: { flex: 2, fontSize: 16, color: '#333' },
  checkboxContainer: { flex: 1, alignItems: 'center' },
  checkbox: { 
    width: 24, 
    height: 24, 
    borderWidth: 2, 
    borderColor: '#4A69FF', 
    borderRadius: 4, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  checked: { backgroundColor: '#f0f4ff' },

  footer: { backgroundColor: '#0e46b4', padding: 15, alignItems: 'center' },
});

export default AttendanceScreen;