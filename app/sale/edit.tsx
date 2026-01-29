import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';

interface CartItem {
  id: number;
  nombre: string;
  precio_unitario: number;
  cantidad: number;
  descuento: number;
}

export default function EditCartItemScreen() {
  const { id } = useLocalSearchParams();
  const [item, setItem] = useState<CartItem>({
    id: 0,
    nombre: '',
    precio_unitario: 0,
    cantidad: 0,
    descuento: 0
  });

  useEffect(() => {
    // In a real app, we would load the cart item from the parent component's state
    // For now, we'll just use dummy data
    setItem({
      id: parseInt(id as string),
      nombre: 'Gansito',
      precio_unitario: 18,
      cantidad: 1,
      descuento: 0
    });
  }, [id]);

  const handleUpdate = () => {
    // Here we would update the item in the parent component's state
    router.back();
  };

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{
          title: 'Editar Producto del Carrito',
          headerStyle: { backgroundColor: '#4a235a' },
          headerTintColor: '#fff'
        }}
      />

      <View style={styles.formContainer}>
        <Text style={styles.title}>EDITAR PRODUCTO DEL CARRITO</Text>

        <View style={styles.formRow}>
          <Text style={styles.label}>ID:</Text>
          <TextInput
            style={styles.input}
            value={item.id.toString()}
            editable={false}
          />
        </View>

        <View style={styles.formRow}>
          <Text style={styles.label}>Nombre:</Text>
          <TextInput
            style={styles.input}
            value={item.nombre}
            editable={false}
          />
        </View>

        <View style={styles.formRow}>
          <Text style={styles.label}>Precio unitario:</Text>
          <TextInput
            style={styles.input}
            value={item.precio_unitario.toString()}
            editable={false}
          />
        </View>

        <View style={styles.formRow}>
          <Text style={styles.label}>Cantidad:</Text>
          <TextInput
            style={styles.input}
            value={item.cantidad.toString()}
            onChangeText={(text) => setItem({ ...item, cantidad: parseInt(text) || 0 })}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.formRow}>
          <Text style={styles.label}>Descuento por unidad:</Text>
          <TextInput
            style={styles.input}
            value={item.descuento.toString()}
            onChangeText={(text) => setItem({ ...item, descuento: parseFloat(text) || 0 })}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.updateButton]}
            onPress={handleUpdate}
          >
            <Text style={styles.buttonText}>ACTUALIZAR</Text>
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
    padding: 16,
  },
  formContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4a235a',
    textAlign: 'center',
    marginBottom: 24,
  },
  formRow: {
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
    backgroundColor: '#f9f9f9',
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
  updateButton: {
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
