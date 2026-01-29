import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { Stack, router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import DeleteSaleDialog from './DeleteSaleDialog';
import { mockSales } from '../../data/mockData';

interface Sale {
  id: number;
  fecha: string;
  email: string;
  total: number;
  items: Array<{
    id: number;
    nombre: string;
    cantidad: number;
    precio_unitario: number;
    descuento: number;
  }>;
}

export default function SaleRegistrationScreen() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedSaleId, setSelectedSaleId] = useState<number | null>(null);

  useEffect(() => {
    setSales(mockSales);
  }, []);

  const handleDelete = async (saleId: number) => {
    try {
      const updatedSales = sales.filter(sale => sale.id !== saleId);
      setSales(updatedSales);
    } catch (error) {
      console.error('Error deleting sale:', error);
    }
  };

  const handleDeleteConfirm = () => {
    if (selectedSaleId) {
      handleDelete(selectedSaleId);
      setShowDeleteDialog(false);
      setSelectedSaleId(null);
    }
  };

  const renderItem = ({ item }: { item: Sale }) => (
    <View style={styles.row}>
      <Text style={styles.cell}>{item.id}</Text>
      <Text style={styles.cell}>{item.email}</Text>
      <TouchableOpacity 
        style={styles.jsonCell}
        onPress={() => router.push(`/registration/edit?id=${item.id}`)}>
        <Text style={styles.jsonText} numberOfLines={2}>
          {JSON.stringify(item.items)}
        </Text>
      </TouchableOpacity>
      <Text style={styles.cell}>${item.total.toFixed(2)}</Text>
      <Text style={styles.cell}>{item.fecha}</Text>
      <View style={styles.actions}>
        <TouchableOpacity 
          style={styles.iconButton}
          onPress={() => router.push(`/registration/edit?id=${item.id}`)}>
          <MaterialIcons name="edit" size={24} color="#3498db" />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.iconButton}
          onPress={() => {
            setSelectedSaleId(item.id);
            setShowDeleteDialog(true);
          }}>
          <MaterialIcons name="delete" size={24} color="#e74c3c" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{
          title: 'Registro de Ventas',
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
            <Text style={styles.headerCell}>Email</Text>
            <Text style={styles.headerCell}>Artículos</Text>
            <Text style={styles.headerCell}>Total</Text>
            <Text style={styles.headerCell}>Fecha</Text>
            <Text style={styles.headerCell}>Acciones</Text>
          </View>

          <FlatList
            data={sales}
            renderItem={renderItem}
            keyExtractor={item => item.id.toString()}
          />
        </View>
      </View>

      <DeleteSaleDialog
        visible={showDeleteDialog}
        onClose={() => {
          setShowDeleteDialog(false);
          setSelectedSaleId(null);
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
  backButton: {
    marginLeft: 16,
  },
  content: {
    flex: 1,
    padding: 16,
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
  cell: {
    flex: 1,
    fontSize: 14,
    textAlign: 'center',
    color: '#2c3e50',
  },
  jsonCell: {
    flex: 1,
    padding: 4,
    backgroundColor: '#f7f9fc',
    borderRadius: 4,
    marginHorizontal: 4,
  },
  jsonText: {
    fontSize: 12,
    color: '#34495e',
    fontFamily: 'monospace',
  },
  actions: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  iconButton: {
    padding: 8,
  },
});
