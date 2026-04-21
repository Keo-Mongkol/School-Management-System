import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function QuizStart() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.header}>
        <MaterialCommunityIcons name="book-open-variant" size={32} color="#fff" />
        <Text style={styles.headerText}>QUIZ</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Start Quiz</Text>
        {/* Placeholder for the illustration seen in the design */}
        <View style={styles.illustrationContainer}>
           <MaterialCommunityIcons name="help-circle-outline" size={120} color="#6A89FF" />
        </View>

        <TouchableOpacity 
          style={styles.startBtn} 
          onPress={() => router.push('/QuizQuestion')}
        >
          <Text style={styles.btnText}>Start</Text>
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
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 30 },
  illustrationContainer: { marginBottom: 50 },
  startBtn: { backgroundColor: '#0e46b4', width: '80%', padding: 15, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});