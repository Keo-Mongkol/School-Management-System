import { Stack } from 'expo-router';
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const ProfileScreen = () => {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ 
        headerTitle: 'Profile',
        headerTransparent: true,
        headerTintColor: '#fff'
      }} />

      {/* Teal Curved Header */}
      <View style={styles.headerTeal}>
        <View style={styles.profileCircle}>
          <View style={styles.innerCircle}>
            {/* Replace with actual image source as seen in image_abd607.png */}
            <Image 
              source={{ uri: 'https://via.placeholder.com/150' }} 
              style={styles.profileImage} 
            />
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.idText}>ID: 165653</Text>

        <View style={styles.infoSection}>
          <DetailItem label="Full Name:" value="Prajesh Shakya" />
          <DetailItem label="Grade:" value="9 'B'" />
          <DetailItem label="Roll No:" value="21" />
          <DetailItem label="Address:" value="Prajesh Shakya" />
          <DetailItem label="Guardian's Name:" value="Prajesh Shakya" />
          <DetailItem label="Guardian's Contact:" value="984646464646" />
        </View>

        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Request Edit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Reusable component for profile rows
const DetailItem = ({ label, value }: { label: string; value: string }) => (
  <View style={styles.detailRow}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  headerTeal: {
    backgroundColor: '#26C49F',
    height: width * 0.5,
    borderBottomLeftRadius: width * 0.4,
    borderBottomRightRadius: width * 0.4,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  profileCircle: {
    width: width * 0.4,
    height: width * 0.4,
    borderRadius: (width * 0.4) / 2,
    backgroundColor: '#26C49F',
    borderWidth: 4,
    borderColor: '#26C49F',
    marginBottom: -width * 0.2,
    elevation: 5,
  },
  innerCircle: {
    flex: 1,
    borderRadius: 1000,
    backgroundColor: '#fff',
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: '#26C49F'
  },
  profileImage: { width: '100%', height: '100%' },
  content: { marginTop: width * 0.25, paddingHorizontal: 30, flex: 1 },
  idText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0e46b4',
    textAlign: 'center',
    marginBottom: 20
  },
  infoSection: { marginBottom: 30 },
  detailRow: { marginBottom: 15 },
  label: { color: '#0e46b4', fontSize: 16, fontWeight: '500' },
  value: { color: '#333', fontSize: 18, marginTop: 2 },
  editButton: {
    backgroundColor: '#0e46b4',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 30
  },
  editButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});

export default ProfileScreen;