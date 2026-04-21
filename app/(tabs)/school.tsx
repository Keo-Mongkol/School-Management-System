import React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// 1. Import the router
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

const App = () => {
  // 2. Initialize the router
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.topLeftCurve} />

      {/* 3. Wrap the logo in TouchableOpacity */}
      <TouchableOpacity 
        activeOpacity={0.8} 
        onPress={() => router.push('/OptionScreen')} // Use the name of your new file
        style={styles.logoContainer}
      >
        <Image 
          source={require('../../assets/images/step.png')} 
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.brandTitle}>CREATIVE READER’S</Text>
        <Text style={styles.brandSubtitle}>PUBLICATION</Text>
      </TouchableOpacity>

      <View style={styles.bottomCurve} />
    </View>
  );
};

// ... keep your styles the same as before

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center', 
    alignItems: 'center',    
  },
  topLeftCurve: {
    position: 'absolute',
    top: -width * 0.3,
    left: -width * 0.3,
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: (width * 0.8) / 2,
    backgroundColor: '#26C49F',
  },
  logoContainer: {
    alignItems: 'center',
    zIndex: 1, // Ensures logo stays above shapes if they overlap
  },
  logo: {
    width: width * 0.5,
    height: width * 0.5,
    marginBottom: 10,
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0e46b4', // Adjusted to match the deeper blue in your image
    letterSpacing: 1,
  },
  brandSubtitle: {
    fontSize: 18,
    color: '#26C49F',
    letterSpacing: 2,
  },
  bottomCurve: {
    position: 'absolute',
    bottom: -height * 0.5, // Pushes half the circle off-screen
    width: width * 1.5,      // Much wider than the screen to create a shallow arc
    height: width * 1.5,
    borderRadius: (width * 1.5) / 2,
    backgroundColor: '#0e46b4',
  },
  footerContainer: {
    position: 'absolute',
    bottom: 30,
    zIndex: 2,
  },
  footerText: {
    color: '#fff',
    fontSize: 12,
  }
});

export default App;