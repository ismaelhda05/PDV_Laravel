import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Image } from 'react-native';
import { Stack, router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import DeleteProductDialog from './DeleteProductDialog';
import { mockProducts } from '../../data/mockData';

interface Product {
  id: number;
  nombre: string;
  precio_unitario: number;
  categoria: string;
  stock: number;
  descripcion: string;
  imagen_url?: string;
}

export default function ProductsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);

  useEffect(() => {
    setProducts(mockProducts);
  }, []);

  const handleEdit = (productId: number) => {
    router.push({
      pathname: '/products/edit',
      params: { id: productId }
    } as any);
  };

  const handleDelete = async (productId: number) => {
    try {
      // Simular la eliminación del producto
      const updatedProducts = products.filter(product => product.id !== productId);
      setProducts(updatedProducts);
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const handleAdd = () => {
    router.push({
      pathname: 'add'
    } as any);
  };

  const handleBack = () => {
    router.replace({
      pathname: '/(tabs)'
    } as any);
  };

  const handleDeleteConfirm = () => {
    setShowDeleteDialog(false);
    setSelectedProductId(null);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{
          title: 'Productos',
          headerStyle: { backgroundColor: '#4a235a' },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontSize: 20,
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.replace('/')}>
            <MaterialIcons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity 
              style={styles.addButton} 
              onPress={() => router.push('/products/add')}
            >
              <View style={styles.buttonContent}>
                <MaterialIcons name="add" size={24} color="#fff" />
                <Text style={styles.addButtonText}>Alta de producto</Text>
              </View>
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
            <Text style={[styles.headerCell, styles.imageColumn]}>Imagen</Text>
            <Text style={[styles.headerCell, styles.idColumn]}>ID</Text>
            <Text style={[styles.headerCell, styles.nameColumn]}>Nombre</Text>
            <Text style={[styles.headerCell, styles.priceColumn]}>Precio</Text>
            <Text style={[styles.headerCell, styles.stockColumn]}>Stock</Text>
            <Text style={[styles.headerCell, styles.categoryColumn]}>Categoría</Text>
            <Text style={[styles.headerCell, styles.actionsColumn]}>Acciones</Text>
          </View>

          <ScrollView style={styles.tableContent}>
            {products.map((product) => (
              <View key={product.id} style={styles.row}>
                <View style={[styles.cell, styles.imageColumn]}>
                  {product.imagen_url ? (
                    <Image 
                      source={{ uri: product.imagen_url }} 
                      style={styles.productImage}
                      resizeMode="cover"
                    />
                  ) : (
                    <View style={styles.noImage}>
                      <MaterialIcons name="image-not-supported" size={24} color="#999" />
                    </View>
                  )}
                </View>
                <Text style={[styles.cell, styles.idColumn]}>{product.id}</Text>
                <Text style={[styles.cell, styles.nameColumn]}>{product.nombre}</Text>
                <Text style={[styles.cell, styles.priceColumn]}>
                  ${typeof product.precio_unitario === 'number' ? product.precio_unitario.toFixed(2) : '0.00'}
                </Text>
                <Text style={[styles.cell, styles.stockColumn]}>{product.stock}</Text>
                <Text style={[styles.cell, styles.categoryColumn]}>{product.categoria || '-'}</Text>
                <View style={[styles.cell, styles.actionsColumn, styles.actionButtons]}>
                  <TouchableOpacity 
                    style={styles.iconButton}
                    onPress={() => handleEdit(product.id)}>
                    <MaterialIcons name="edit" size={24} color="#4a235a" />
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.iconButton}
                    onPress={() => {
                      setSelectedProductId(product.id);
                      setShowDeleteDialog(true);
                    }}>
                    <MaterialIcons name="delete" size={24} color="#e74c3c" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      </View>

      <DeleteProductDialog
        visible={showDeleteDialog}
        productId={selectedProductId}
        onClose={() => {
          setShowDeleteDialog(false);
          setSelectedProductId(null);
        }}
        onConfirm={handleDeleteConfirm}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4a235a',
  },
  addButton: {
    backgroundColor: '#9b59b6',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  backButton: {
    marginLeft: 16,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tableContent: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#4a235a',
    padding: 12,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
  },
  headerCell: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  cell: {
    padding: 12,
    justifyContent: 'center',
  },
  imageColumn: {
    width: 80,
    alignItems: 'center',
  },
  idColumn: {
    width: 60,
  },
  nameColumn: {
    flex: 2,
  },
  priceColumn: {
    width: 100,
  },
  stockColumn: {
    width: 80,
  },
  categoryColumn: {
    flex: 1,
  },
  actionsColumn: {
    width: 100,
  },
  productImage: {
    width: 50,
    height: 50,
    borderRadius: 4,
  },
  noImage: {
    width: 50,
    height: 50,
    borderRadius: 4,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  iconButton: {
    padding: 8,
  },
});
