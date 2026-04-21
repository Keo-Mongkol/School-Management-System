import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function StudentResultList() {
  const router = useRouter();
  const terminals = ['First Terminal', 'Second Terminal'];

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <MaterialCommunityIcons name="file-certificate" size={32} color="#fff" />
        <Text style={styles.headerText}>RESULT</Text>
      </View>

      <ScrollView contentContainerStyle={styles.listContent}>
        {terminals.map((term, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.cardAccent} />
            <View style={styles.cardBody}>
              <Text style={styles.termTitle}>{term}</Text>
              <View style={styles.placeholder} />
              <TouchableOpacity 
                onPress={() => router.push('/StudentResultDetail')}
                style={styles.viewButton}
              >
                <Text style={styles.viewText}>VIEW</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { backgroundColor: '#0e46b4', paddingTop: 50, paddingBottom: 20, alignItems: 'center', flexDirection: 'row', justifyContent: 'center' },
  headerText: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginLeft: 10 },
  listContent: { padding: 20 },
  card: { backgroundColor: '#fff', borderRadius: 10, marginBottom: 20, elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4 },
  cardAccent: { height: 8, backgroundColor: '#0e46b4', borderTopLeftRadius: 10, borderTopRightRadius: 10 },
  cardBody: { padding: 20 },
  termTitle: { fontSize: 18, fontWeight: 'bold', color: '#0e46b4', marginBottom: 10 },
  placeholder: { height: 50, backgroundColor: '#ccc', borderRadius: 5, marginBottom: 10 },
  viewButton: { alignSelf: 'flex-end' },
  viewText: { color: '#0e46b4', fontWeight: 'bold', fontSize: 16 }
});