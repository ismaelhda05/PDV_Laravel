import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { Stack, router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { apiService } from '../../services/api';

interface Product {
  id: number;
  nombre: string;
  precio_unitario: number;
  categoria: string;
  stock: number;
  descripcion: string;
}

interface CartItem {
  id: number;
  nombre: string;
  categoria: string;
  precio_unitario: number;
  cantidad: number;
  descuento: number;
}

export default function AddToCartScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([
    {
      id: 1,
      nombre: "Coca Cola 600ml",
      precio_unitario: 18.50,
      categoria: "Bebidas",
      stock: 24,
      descripcion: "Refresco Coca Cola botella 600ml"
    },
    {
      id: 2,
      nombre: "Sabritas Original 45g",
      precio_unitario: 15.00,
      categoria: "Botanas",
      stock: 36,
      descripcion: "Papas fritas Sabritas sabor original"
    }
  ]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState('');
  const [discount, setDiscount] = useState('');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await apiService.getProducts();
      setProducts(data);
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const filteredProducts = products.filter(product => 
    product.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.descripcion.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleAdd = () => {
    if (selectedProduct) {
      const cartItem: CartItem = {
        id: selectedProduct.id,
        nombre: selectedProduct.nombre,
        categoria: selectedProduct.categoria,
        precio_unitario: selectedProduct.precio_unitario,
        cantidad: parseInt(quantity),
        descuento: parseFloat(discount) || 0
      };

      // Here we would typically add the item to the cart state in the parent component
      router.back();
    }
  };

  const renderItem = ({ item }: { item: Product }) => (
    <TouchableOpacity 
      style={[
        styles.row,
        selectedProduct?.id === item.id && styles.selectedRow
      ]}
      onPress={() => handleSelectProduct(item)}
    >
      <Text style={styles.cell}>{item.id}</Text>
      <Text style={styles.cell}>{item.nombre}</Text>
      <Text style={styles.cell}>${item.precio_unitario}</Text>
      <Text style={styles.cell}>{item.categoria}</Text>
      <Text style={styles.cell}>{item.stock}</Text>
      <Text style={styles.cell}>{item.descripcion}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{
          title: 'Agregar Producto a la Venta',
          headerStyle: { backgroundColor: '#4a235a' },
          headerTintColor: '#fff',
          headerLeft: () => (
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.back()}>
              <MaterialIcons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
          ),
        }}
      />

      <View style={styles.content}>
        <View style={styles.searchContainer}>
          <MaterialIcons name="search" size={24} color="#666" />
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Buscar productos..."
          />
        </View>

        <View style={styles.tableContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.headerCell}>ID</Text>
            <Text style={styles.headerCell}>Nombre</Text>
            <Text style={styles.headerCell}>Precio</Text>
            <Text style={styles.headerCell}>Categoría</Text>
            <Text style={styles.headerCell}>Stock</Text>
            <Text style={styles.headerCell}>Descripción</Text>
          </View>

          <FlatList
            data={filteredProducts}
            renderItem={renderItem}
            keyExtractor={item => item.id.toString()}
            style={styles.list}
          />
        </View>

        {selectedProduct && (
          <View style={styles.footer}>
            <View style={styles.formFields}>
              <View style={styles.formField}>
                <Text style={styles.label}>Cantidad:</Text>
                <TextInput
                  style={styles.input}
                  value={quantity}
                  onChangeText={setQuantity}
                  keyboardType="numeric"
                  placeholder="Ingrese la cantidad"
                />
              </View>

              <View style={styles.formField}>
                <Text style={styles.label}>Descuento por unidad:</Text>
                <TextInput
                  style={styles.input}
                  value={discount}
                  onChangeText={setDiscount}
                  keyboardType="numeric"
                  placeholder="Ingrese el descuento"
                />
              </View>
            </View>

            <View style={styles.buttonContainer}>
              <TouchableOpacity 
                style={[styles.button, styles.cancelButton]}
                onPress={() => router.back()}>
                <Text style={[styles.buttonText, styles.cancelButtonText]}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.button, styles.addButton]}
                onPress={handleAdd}>
                <Text style={[styles.buttonText, styles.addButtonText]}>Aceptar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4a235a',
  },
  backButton: {
    marginLeft: 16,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
  },
  tableContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingVertical: 12,
    backgroundColor: '#f0e6f7',
  },
  headerCell: {
    flex: 1,
    fontWeight: 'bold',
    color: '#4a235a',
    fontSize: 14,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingVertical: 12,
    alignItems: 'center',
  },
  selectedRow: {
    backgroundColor: '#f0e6f7',
  },
  cell: {
    flex: 1,
    fontSize: 14,
    textAlign: 'center',
    color: '#2c3e50',
  },
  list: {
    flex: 1,
  },
  footer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    gap: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  formFields: {
    gap: 16,
  },
  formField: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#f5f6fa',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 16,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    minWidth: 120,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#f5f6fa',
  },
  addButton: {
    backgroundColor: '#4a235a',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButtonText: {
    color: '#666',
  },
  addButtonText: {
    color: '#fff',
  },
});
