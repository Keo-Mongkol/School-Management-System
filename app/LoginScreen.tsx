import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Dimensions, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const LoginScreen = () => {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const handleLogin = () => {
  const user = username.toLowerCase();
    
    if (user === 'teacher' && password === '12345') {
      router.push('/TeacherDashboard');
    } 
    else if (user === 'student' && password === '12345') {
      router.push('/StudentDashboard');
    } 
    else {
      Alert.alert(
        "Invalid Login", 
        "Use 'teacher' or 'student' with password '12345'"
      );
    }
  };
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerTitle: '', headerTransparent: true, headerTintColor: '#fff' }} />

      {/* Reusable Teal Header */}
      <View style={styles.headerTeal}>
        <View style={styles.whiteCircle}>
          <Image source={require('../assets/images/step.png')} style={styles.logo} resizeMode="contain" />
        </View>
      </View>

      <View style={styles.formContainer}>
        {/* Username */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Username</Text>
          <View style={styles.inputWrapper}>
            <TextInput 
              style={styles.input} 
              placeholder="Username" 
              onChangeText={setUsername} // Set username state
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Password Field */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <View style={styles.inputWrapper}>
            <TextInput 
              style={styles.input} 
              placeholder="****************" 
              placeholderTextColor="#ccc" 
              secureTextEntry={!showPassword}
              onChangeText={setPassword}
            />
          </View>
        </View>

        {/* Login Button */}
        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        {/* Forgot Password */}
        <TouchableOpacity style={styles.forgotButton}>
          <Text style={styles.forgotText}>Forgot Password ?</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  headerTeal: {
    backgroundColor: '#26C49F',
    height: width * 0.6,
    borderBottomLeftRadius: width * 0.5,
    borderBottomRightRadius: width * 0.5,
    alignItems: 'center',
    justifyContent: 'flex-end',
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
  logo: { width: '80%', height: '80%' },
  formContainer: { marginTop: width * 0.4, paddingHorizontal: 30 },
  inputGroup: { marginBottom: 25 },
  label: { fontSize: 16, color: '#333', marginBottom: 5, fontWeight: '500' },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#ccc',
    paddingBottom: 5,
  },
  input: { flex: 1, fontSize: 16, color: '#000' },
  loginButton: {
    backgroundColor: '#0e46b4',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 40,
  },
  loginButtonText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  forgotButton: { marginTop: 20, alignItems: 'center' },
  forgotText: { color: '#ccc', fontSize: 14 },
});

export default LoginScreen;