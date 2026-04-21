import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function QuizScore() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.header}>
        <MaterialCommunityIcons name="book-open-variant" size={32} color="#fff" />
        <Text style={styles.headerText}>QUIZ</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.scoreTitle}>Score</Text>
        <View style={styles.scoreBox}>
          <Text style={styles.scoreText}>Score : 4</Text>
          <Text style={styles.scoreText}>Total : 5</Text>
        </View>

        <TouchableOpacity 
          style={styles.homeBtn} 
          onPress={() => router.replace('/StudentDashboard')}
        >
          <Text style={styles.btnText}>Back to Dashboard</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { backgroundColor: '#0e46b4', paddingTop: 50, paddingBottom: 20, alignItems: 'center', flexDirection: 'row', justifyContent: 'center' },
  headerText: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginLeft: 10 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  scoreTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  scoreBox: { marginVertical: 30, alignItems: 'center' },
  scoreText: { fontSize: 20, fontWeight: '500', color: '#333', marginBottom: 10 },
  homeBtn: { backgroundColor: '#0e46b4', paddingHorizontal: 30, paddingVertical: 15, borderRadius: 10, marginTop: 20 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});