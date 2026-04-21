import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
const router = useRouter();

const { width } = Dimensions.get('window');

const OptionScreen = () => {
  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{ 
          headerTitle: '', 
          headerTransparent: true, 
          headerTintColor: '#fff', 
        }} 
      />

      {/* Teal Header */}
      <View style={styles.headerTeal}>
        <View style={styles.whiteCircle}>
          <Image 
            source={require('../assets/images/step.png')} 
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
      </View>

      {/* Selection Content */}
      <View style={styles.content}>
        <Text style={styles.instructionText}>Choose your option</Text>

        <View style={styles.buttonGrid}>
          {/* Student Button */}
          <TouchableOpacity 
            style={styles.optionItem} 
            onPress={() => router.push('/LoginScreen')} // Added this
          >
            <View style={styles.iconSquare}>
              <Image source={require('../assets/images/student.png')} style={styles.buttonIcon} />
            </View>
            <Text style={styles.optionLabel}>Student</Text>
          </TouchableOpacity>

          {/* Teacher Button */}
          <TouchableOpacity 
            style={styles.optionItem} 
            onPress={() => router.push('/LoginScreen')} // Added this
          >
            <View style={styles.iconSquare}>
              <Image source={require('../assets/images/teacher.png')} style={styles.buttonIcon} />
            </View>
            <Text style={styles.optionLabel}>Teacher</Text>
          </TouchableOpacity>
        </View>

        {/* Guest Button */}
        <TouchableOpacity style={styles.optionItem}>
          <View style={styles.iconSquare}>
             <Image 
               source={require('../assets/images/guest.png')} 
               style={styles.buttonIcon} 
             />
          </View>
          <Text style={styles.optionLabel}>Guest</Text>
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
  headerTeal: {
    backgroundColor: '#26C49F',
    height: width * 0.6,
    borderBottomLeftRadius: width * 0.5,
    borderBottomRightRadius: width * 0.5,
    alignItems: 'center',
    justifyContent: 'flex-end',
    overflow: 'visible',
  },
  whiteCircle: {
    width: width * 0.45,
    height: width * 0.45,
    borderRadius: (width * 0.45) / 2,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#26C49F',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: -width * 0.22, 
    elevation: 5,
  },
  logo: {
    width: '80%',
    height: '80%',
  },
  content: {
    marginTop: width * 0.3,
    alignItems: 'center',
  },
  instructionText: {
    fontSize: 18,
    color: '#0e46b4',
    fontWeight: 'bold',
    marginBottom: 30,
  },
  buttonGrid: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    width: '100%',
    marginBottom: 20,
  },
  optionItem: {
    alignItems: 'center',
  },
  iconSquare: {
    width: 100,
    height: 100,
    backgroundColor: '#0e46b4',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  buttonIcon: {
    width: '60%',
    height: '60%',
    tintColor: '#fff', // This makes your icons white if they are PNG silhouettes
  },
  optionLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
});

export default OptionScreen;