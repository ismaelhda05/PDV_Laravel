import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { apiService } from '../../services/api';

export default function AddCategoryScreen() {
  const router = useRouter();
  const [nombre, setNombre] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!nombre.trim()) {
      setError('El nombre es requerido');
      return;
    }

    try {
      console.log('Enviando categoría:', { nombre });
      const response = await apiService.createCategory({ nombre });
      console.log('Respuesta:', response);
      
      if (response.status === 'success') {
        router.back();
      } else {
        setError(response.mensaje || 'Error al crear la categoría');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Error al crear la categoría');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Volver</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.formContainer}>
        <View style={styles.formHeader}>
          <Text style={styles.formTitle}>ALTA DE CATEGORÍA</Text>
        </View>

        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        <View style={styles.formGroup}>
          <Text style={styles.label}>Nombre:</Text>
          <TextInput
            style={styles.input}
            value={nombre}
            onChangeText={setNombre}
            placeholder="Nombre de la categoría"
            autoFocus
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
    backgroundColor: '#4A235A',
    padding: 16,
    alignItems: 'center',
  },
  header: {
    marginBottom: 24,
    width: '80%',
    maxWidth: 600,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 18,
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 4,
    overflow: 'hidden',
    width: '80%',
    maxWidth: 600,
  },
  formHeader: {
    backgroundColor: '#4A235A',
    padding: 16,
    alignItems: 'center',
  },
  formTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  formGroup: {
    padding: 16,
  },
  label: {
    fontSize: 16,
    color: '#2C3E50',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#BDC3C7',
    borderRadius: 4,
    padding: 8,
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
  },
  button: {
    flex: 1,
    padding: 12,
    borderRadius: 4,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  acceptButton: {
    backgroundColor: '#2ECC71',
  },
  cancelButton: {
    backgroundColor: '#E74C3C',
  },
  errorContainer: {
    backgroundColor: '#FADBD8',
    padding: 12,
    margin: 16,
    borderRadius: 4,
  },
  errorText: {
    color: '#C0392B',
    fontSize: 14,
    textAlign: 'center',
  },
});
