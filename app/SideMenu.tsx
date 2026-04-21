import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const SideMenu = ({ onClose }: { onClose: () => void }) => {
  const router = useRouter();

  const menuItems = [
    { label: 'Profile of School', icon: 'school', library: 'Ionicons' },
    { label: 'Profile of publication', icon: 'newspaper-variant-outline', library: 'MaterialCommunityIcons' },
    { label: 'Emergency contacts', icon: 'phone-alt', library: 'FontAwesome5' },
    { label: 'Settings', icon: 'settings-sharp', library: 'Ionicons' },
    { label: 'Logout', icon: 'log-out-outline', library: 'Ionicons', isLogout: true },
  ];

  const handlePress = (item: any) => {
    if (item.isLogout) {
      router.replace('/LoginScreen'); // Send back to login
    }
    onClose(); // Close drawer after selection
  };

  return (
    <View style={styles.overlay}>
      {/* 1. DRAWER CONTENT FIRST (Left side) */}
      <View style={styles.drawerContainer}>
        <SafeAreaView style={styles.safeArea}>
          {/* Top Section (Grey in your image) */}
          <View style={styles.drawerHeader} />

          <View style={styles.menuList}>
            {menuItems.map((item, index) => (
              <TouchableOpacity 
                key={index} 
                style={styles.menuItem} 
                onPress={() => handlePress(item)}
              >
                <View style={styles.iconBox}>
                   {/* Icon logic here */}
                </View>
                <Text style={styles.menuLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </SafeAreaView>
      </View>

      {/* 2. DIMMER SECOND (Right side) */}
      <TouchableOpacity 
        style={styles.dimmer} 
        activeOpacity={1} 
        onPress={onClose} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width,
    height: height,
    zIndex: 1000,
    flexDirection: 'row', // Keeps items side-by-side
  },
  dimmer: {
    flex: 1,                 // Takes up the remaining 30% of the screen
    backgroundColor: 'rgba(0,0,0,0.4)', // Dims the dashboard behind it
  },
  drawerContainer: {
    width: width * 0.7,      // Menu takes 70% of screen width
    height: '100%',
    backgroundColor: '#0e46b4', // Matches the blue in your image
    elevation: 10,           // Shadow for Android
    shadowColor: '#000',     // Shadow for iOS
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.3,
  },
  safeArea: { flex: 1 },
  drawerHeader: {
    height: height * 0.25,
    backgroundColor: '#ccc', // The grey section from your image
  },
  menuList: {
    paddingTop: 30,
    paddingHorizontal: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 35,
  },
  iconBox: {
    width: 30,
    alignItems: 'center',
    marginRight: 15,
  },
  menuLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default SideMenu;