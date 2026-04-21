import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import SideMenu from './SideMenu';

const { width } = Dimensions.get('window');

const StudentDashboard = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter(); 

  const menuItems = [
    { id: '1', title: 'Attendance', icon: 'file-document-edit', library: 'MaterialCommunityIcons' },
    { id: '2', title: 'Homework', icon: 'library-books', library: 'MaterialCommunityIcons' },
    { id: '3', title: 'Result', icon: 'file-certificate', library: 'MaterialCommunityIcons' },
    { id: '4', title: 'Exam Routine', icon: 'list-status', library: 'MaterialCommunityIcons' },
    { id: '5', title: 'Solution', icon: 'lightbulb-on', library: 'MaterialCommunityIcons' },
    { id: '6', title: 'Quiz', icon: 'book-open-variant', library: 'MaterialCommunityIcons' },
  ];

  return (
    <View style={{ flex: 1 }}>
      <Modal
        visible={isMenuOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsMenuOpen(false)}
      >
        <SideMenu onClose={() => setIsMenuOpen(false)} />
      </Modal>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>  
        <Stack.Screen options={{ 
            headerTitle: '', 
            headerTransparent: true, 
            headerLeft: () => (
              <TouchableOpacity 
                style={{ marginLeft: 15 }} 
                onPress={() => setIsMenuOpen(true)}
              >
                <Ionicons name="menu" size={32} color="#fff" />
              </TouchableOpacity>
            ) 
        }} />

        <View style={styles.headerTeal}>
          {/* Linked the Profile Circle to ProfileScreen */}
          <TouchableOpacity 
            style={styles.profileCircle}
            onPress={() => router.push('/ProfileScreen')}
            activeOpacity={0.8}
          >
            <View style={styles.innerCircle}>
              <Ionicons name="happy-outline" size={80} color="#ccc" />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <TouchableOpacity style={styles.welcomeCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.welcomeTitle}>Welcome Message</Text>
              <Ionicons name="arrow-forward" size={24} color="#fff" />
            </View>
            <Text style={styles.welcomeText}>
              The standard Lorem Ipsum passage "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </Text>
          </TouchableOpacity>

          <View style={styles.grid}>
            {menuItems.map((item) => (
              <TouchableOpacity 
                key={item.id} 
                style={styles.menuItem}
                onPress={() => {
                  if (item.title === 'Homework') {
                    router.push('/StudentHomework');
                  } else if (item.title === 'Result') {
                    router.push('/StudentResultList');
                  } else if (item.title === 'Solution') {
                    router.push('/StudentSolutionAsk');
                  } else if (item.title === 'Quiz') {
                    router.push('/QuizStart');
                  } else if (item.title === 'Attendance') {
                    // You can add router.push('/AttendanceScreen') here if needed
                  } else if (item.title === 'Exam Routine') {
                    router.push('/ExamRoutineScreen');
                  }
                }}
              >
                <View style={styles.iconContainer}>
                  <MaterialCommunityIcons name={item.icon as any} size={40} color="#0e46b4" />
                </View>
                <Text style={styles.menuLabel}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  headerTeal: {
    backgroundColor: '#26C49F',
    height: width * 0.7,
    borderBottomLeftRadius: width * 0.5,
    borderBottomRightRadius: width * 0.5,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  profileCircle: {
    width: width * 0.5,
    height: width * 0.5,
    borderRadius: (width * 0.5) / 2,
    backgroundColor: '#26C49F',
    borderWidth: 6,
    borderColor: '#26C49F',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: -width * 0.25,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  innerCircle: {
    width: '95%',
    height: '95%',
    borderRadius: 1000,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#26C49F'
  },
  content: { marginTop: width * 0.3, paddingHorizontal: 20, paddingBottom: 40 },
  welcomeCard: {
    backgroundColor: '#0e46b4',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  welcomeTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  welcomeText: { color: '#fff', fontSize: 13, opacity: 0.9, lineHeight: 18 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  menuItem: { width: '30%', alignItems: 'center', marginBottom: 25 },
  iconContainer: {
    width: width * 0.24,
    height: width * 0.24,
    backgroundColor: '#e8f6f3',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  menuLabel: { fontSize: 13, color: '#333', textAlign: 'center', fontWeight: '500' },
});

export default StudentDashboard;