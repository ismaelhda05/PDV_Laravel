import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { apiService } from '../../services/api';

interface UserForm {
  nombre: string;
  email: string;
  telefono: string;
}

export default function EditUserScreen() {
  const { id } = useLocalSearchParams();
  const [user, setUser] = useState<UserForm>({
    nombre: '',
    email: '',
    telefono: '',
  });

  useEffect(() => {
    loadUser();
  }, [id]);

  const loadUser = async () => {
    try {
      const data = await apiService.getUsers();
      const userData = data.find((u: any) => u.id === parseInt(id as string));
      if (userData) {
        setUser({
          nombre: userData.nombre,
          email: userData.email,
          telefono: userData.telefono,
        });
      }
    } catch (error) {
      console.error('Error loading user:', error);
    }
  };

  const handleSubmit = async () => {
    try {
      await apiService.updateUser(parseInt(id as string), user);
      router.back();
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{
          title: 'Actualizar Usuario',
          headerStyle: { backgroundColor: '#4a235a' },
          headerTintColor: '#fff'
        }}
      />

      <View style={styles.formContainer}>
        <Text style={styles.title}>ACTUALIZAR USUARIO</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Nombre:</Text>
          <TextInput
            style={styles.input}
            value={user.nombre}
            onChangeText={(text) => setUser({ ...user, nombre: text })}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email:</Text>
          <TextInput
            style={styles.input}
            value={user.email}
            onChangeText={(text) => setUser({ ...user, email: text })}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Teléfono:</Text>
          <TextInput
            style={styles.input}
            value={user.telefono}
            onChangeText={(text) => setUser({ ...user, telefono: text })}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.acceptButton]} 
            onPress={handleSubmit}
          >
            <Text style={styles.buttonText}>ACEPTAR</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.cancelButton]}
            onPress={() => router.back()}
          >
            <Text style={styles.buttonText}>CANCELAR</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4a235a',
  },
  formContainer: {
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 8,
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4a235a',
    textAlign: 'center',
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    padding: 8,
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 24,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 4,
    minWidth: 120,
  },
  acceptButton: {
    backgroundColor: '#2ecc71',
  },
  cancelButton: {
    backgroundColor: '#e74c3c',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
