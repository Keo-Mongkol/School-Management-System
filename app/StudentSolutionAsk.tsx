import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function StudentSolutionAsk() {
  const router = useRouter();
  const [question, setQuestion] = useState('');

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* Header matching provided design */}
      <View style={styles.header}>
        <MaterialCommunityIcons name="file-question" size={32} color="#fff" />
        <Text style={styles.headerText}>ASK QUESTION</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>Ask your Question Below</Text>
        
        <TextInput
          style={styles.inputArea}
          multiline
          placeholder="Type your question here..."
          value={question}
          onChangeText={setQuestion}
          textAlignVertical="top"
        />

        <TouchableOpacity style={styles.uploadBtn}>
          <Text style={styles.uploadText}>Upload File</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.submitBtn}
          onPress={() => router.push('/StudentSolutionDetail')}
        >
          <Text style={styles.submitText}>Ask Question</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { backgroundColor: '#0e46b4', paddingTop: 50, paddingBottom: 20, alignItems: 'center', flexDirection: 'row', justifyContent: 'center' },
  headerText: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginLeft: 10 },
  content: { padding: 20 },
  label: { fontSize: 16, color: '#333', marginBottom: 10 },
  inputArea: { borderWidth: 1, borderColor: '#4b73ff', borderRadius: 5, height: 250, padding: 15, fontSize: 16 },
  uploadBtn: { backgroundColor: '#0e46b4', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 5, alignSelf: 'flex-start', marginTop: 15 },
  uploadText: { color: '#fff', fontWeight: '500' },
  submitBtn: { backgroundColor: '#0e46b4', paddingVertical: 15, borderRadius: 10, alignItems: 'center', marginTop: 150 },
  submitText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});