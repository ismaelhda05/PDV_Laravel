'use client';

import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Stack, router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { apiService } from '../../services/api';
import { sharedStyles } from './styles';

interface CartItem {
  id: number;
  nombre: string;
  categoria: string;
  precio_unitario: number;
  cantidad: number;
  descuento: number;
}

export default function SaleScreen() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [clientEmail, setClientEmail] = useState('');
  const [total, setTotal] = useState(0);

  useEffect(() => {
    calculateTotal();
  }, [cartItems]);

  const calculateTotal = () => {
    const newTotal = cartItems.reduce((sum, item) => {
      return sum + (item.precio_unitario - item.descuento) * item.cantidad;
    }, 0);
    setTotal(newTotal);
  };

  const handleAddProduct = () => {
    router.push('/sale/add');
  };

  const handleEditItem = (item: CartItem) => {
    router.push(`/sale/edit?id=${item.id}`);
  };

  const handleDeleteItem = async (itemId: number) => {
    const updatedItems = cartItems.filter(item => item.id !== itemId);
    setCartItems(updatedItems);
  };

  const handleCompleteSale = async () => {
    if (cartItems.length === 0) {
      alert('Por favor, agregue productos antes de finalizar la venta');
      return;
    }

    try {
      const saleData = {
        products: cartItems.map(item => ({
          id: item.id,
          quantity: item.cantidad
        })),
        client_email: clientEmail || undefined
      };

      await apiService.createSale(saleData);
      
      setCartItems([]);
      setClientEmail('');
      alert('¡Venta completada exitosamente!');
      
    } catch (error) {
      console.error('Error al completar la venta:', error);
      alert('Ha ocurrido un error al procesar la venta');
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{
          title: 'Venta',
          headerStyle: { backgroundColor: '#4a235a' },
          headerTintColor: '#fff',
          headerLeft: () => (
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.replace('/')}>
              <MaterialIcons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
          ),
        }}
      />

      <View style={styles.content}>
        <View style={styles.tableContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.headerCell}>ID</Text>
            <Text style={styles.headerCell}>Nombre</Text>
            <Text style={styles.headerCell}>Precio</Text>
            <Text style={styles.headerCell}>Cantidad</Text>
            <Text style={styles.headerCell}>Descuento</Text>
            <Text style={styles.headerCell}>Total</Text>
            <Text style={styles.headerCell}>Acciones</Text>
          </View>

          <ScrollView style={styles.tableContent}>
            {cartItems.map((item) => (
              <View key={item.id} style={styles.row}>
                <Text style={styles.cell}>{item.id}</Text>
                <Text style={styles.cell}>{item.nombre}</Text>
                <Text style={styles.cell}>${item.precio_unitario}</Text>
                <Text style={styles.cell}>{item.cantidad}</Text>
                <Text style={styles.cell}>${item.descuento}</Text>
                <Text style={styles.cell}>${(item.precio_unitario - item.descuento) * item.cantidad}</Text>
                <View style={styles.actions}>
                  <TouchableOpacity 
                    style={styles.iconButton}
                    onPress={() => handleEditItem(item)}
                    accessibilityLabel="Editar producto">
                    <MaterialIcons name="edit" size={24} color="#4a235a" />
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.iconButton}
                    onPress={() => handleDeleteItem(item.id)}
                    accessibilityLabel="Eliminar producto">
                    <MaterialIcons name="delete" size={24} color="#e74c3c" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.totalSection}>
          <Text style={styles.totalLabel}>Total de la venta:</Text>
          <Text style={styles.totalAmount}>${total.toFixed(2)}</Text>
        </View>

        <TextInput
          style={styles.emailInput}
          value={clientEmail}
          onChangeText={setClientEmail}
          placeholder="Correo electrónico del cliente"
          keyboardType="email-address"
          placeholderTextColor="#666"
        />

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={handleAddProduct}>
            <View style={styles.buttonContent}>
              <MaterialIcons name="add" size={24} color="#4a235a" />
              <Text style={[styles.buttonText, styles.addButtonText]}>Alta de producto</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.completeButton}
            onPress={handleCompleteSale}>
            <View style={styles.buttonContent}>
              <MaterialIcons name="shopping-cart-checkout" size={24} color="#4a235a" />
              <Text style={[styles.buttonText, styles.completeButtonText]}>Finalizar venta</Text>
            </View>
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
  content: {
    flex: 1,
    padding: 16,
  },
  backButton: {
    marginLeft: 16,
  },
  tableContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 16,
    flex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#4a235a',
    padding: 12,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  headerCell: {
    flex: 1,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  tableContent: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    padding: 12,
    backgroundColor: '#fff',
  },
  cell: {
    flex: 1,
    textAlign: 'center',
    color: '#4a235a',
  },
  actions: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  iconButton: {
    padding: 4,
  },
  totalSection: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 12,
    borderRadius: 8,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
    color: '#fff',
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  emailInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  addButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  completeButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  addButtonText: {
    color: '#4a235a',
  },
  completeButtonText: {
    color: '#4a235a',
  },
});
