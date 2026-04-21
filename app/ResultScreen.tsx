import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const ResultScreen = () => {
  // Define the examination terminals
  const terminals = [
    { id: '1', title: 'First Terminal' },
    { id: '2', title: 'Second Terminal' },
  ];

  const handlePublish = (terminalTitle: string) => {
    console.log(`Publishing results for ${terminalTitle}`);
    // Add your publishing logic here
  };

  return (
    <View style={styles.container}>
      {/* Remove the default header to use our custom one */}
      <Stack.Screen options={{ headerShown: false }} />

      {/* Blue Header Section */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <MaterialCommunityIcons name="file-certificate" size={36} color="#fff" />
          <Text style={styles.headerTitle}>RESULT</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {terminals.map((item) => (
          <View key={item.id} style={styles.resultCard}>
            {/* Blue accent bar at the top of the card */}
            <View style={styles.cardAccent} />
            
            <View style={styles.cardBody}>
              <Text style={styles.terminalTitle}>{item.title}</Text>
              
              {/* Grey placeholder area as seen in the design */}
              <View style={styles.placeholderArea} />
              
              <TouchableOpacity 
                style={styles.publishButton}
                onPress={() => handlePublish(item.title)}
              >
                <Text style={styles.publishText}>PUBLISH</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#0e46b4',
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginLeft: 15,
    letterSpacing: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 30,
  },
  resultCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 30,
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    // Elevation for Android
    elevation: 8,
    overflow: 'hidden',
  },
  cardAccent: {
    height: 10,
    backgroundColor: '#0e46b4',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  cardBody: {
    padding: 20,
  },
  terminalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0e46b4',
    marginBottom: 15,
  },
  placeholderArea: {
    height: 60,
    backgroundColor: '#cccccc', // Grey placeholder from the image
    borderRadius: 4,
    marginBottom: 15,
  },
  publishButton: {
    alignSelf: 'flex-end',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  publishText: {
    color: '#0e46b4',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});

export default ResultScreen;