import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function QuizQuestion() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.header}>
        <MaterialCommunityIcons name="book-open-variant" size={32} color="#fff" />
        <Text style={styles.headerText}>QUIZ</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.questionText}>What is first king of Nepal?</Text>
        
        {['Prithvi Narayan Shah', 'Option B', 'Option C', 'Option D'].map((option, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.optionBtn}
            onPress={() => router.push('/QuizScore')}
          >
            <Text style={styles.optionText}>{option}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { backgroundColor: '#0e46b4', paddingTop: 50, paddingBottom: 20, alignItems: 'center', flexDirection: 'row', justifyContent: 'center' },
  headerText: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginLeft: 10 },
  content: { padding: 30, alignItems: 'center' },
  questionText: { fontSize: 28, fontWeight: 'bold', color: '#0e46b4', textAlign: 'center', marginVertical: 40 },
  optionBtn: { backgroundColor: '#4b73ff', width: '100%', padding: 18, borderRadius: 12, marginBottom: 15, alignItems: 'center' },
  optionText: { color: '#fff', fontSize: 18, fontWeight: '500' }
});