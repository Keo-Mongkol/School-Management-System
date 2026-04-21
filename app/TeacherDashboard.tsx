import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const TeacherDashboard = () => {
  const router = useRouter();

  const menuItems = [
    { id: '1', title: 'Attendance', icon: 'file-document-edit', library: 'MaterialCommunityIcons' },
    { id: '2', title: 'Homework', icon: 'library-books', library: 'MaterialCommunityIcons' },
    { id: '3', title: 'Result', icon: 'file-certificate', library: 'MaterialCommunityIcons' },
    { id: '4', title: 'Exam Routine', icon: 'list-status', library: 'MaterialCommunityIcons' },
    { id: '5', title: 'Solution', icon: 'lightbulb-on', library: 'MaterialCommunityIcons' },
    { id: '6', title: 'Notice & Events', icon: 'book-open-variant', library: 'MaterialCommunityIcons' },
    { id: '7', title: 'Add Account', icon: 'person-add', library: 'Ionicons' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Stack.Screen options={{ headerTitle: '', headerTransparent: true, headerTintColor: '#fff' }} />

      <View style={styles.headerTeal}>
        {/* Profile Circle now acts as a button to ProfileScreen */}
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
                if (item.title === 'Add Account') {
                  router.push('/AddAccount');
                } else if (item.title === 'Homework') {
                  router.push('/HomeworkSelection');
                } else if (item.title === 'Attendance') {
                  router.push('/AttendanceScreen');
                } else if (item.title === 'Result') {
                  router.push('/ResultScreen');
                } else if (item.title === 'Exam Routine') {
                  router.push('/ExamRoutineScreen');
                } else if (item.title === 'Notice & Events') {
                  router.push('/NoticeEventsScreen');
                } else if (item.title === 'Solution') {
                  router.push('/SolutionsScreen');
                }
              }}
            >
              <View style={styles.iconContainer}>
                {item.library === 'MaterialCommunityIcons' ? (
                  <MaterialCommunityIcons name={item.icon as any} size={40} color="#0e46b4" />
                ) : (
                  <Ionicons name={item.icon as any} size={40} color="#0e46b4" />
                )}
              </View>
              <Text style={styles.menuLabel}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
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
    // Shadow for iOS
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

export default TeacherDashboard;