import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { apiService } from '../../services/api';
import EditSaleItemDialog from './EditSaleItemDialog';

interface SaleItem {
  id: number;
  nombre: string;
  categoria: string;
  precio_unitario: number;
  cantidad: number;
  subtotal: number;
  descuento: number;
}

interface Sale {
  id: number;
  items: SaleItem[];
}

export default function EditSaleScreen() {
  const { id } = useLocalSearchParams();
  const [items, setItems] = useState<SaleItem[]>([]);
  const [total, setTotal] = useState(0);
  const [editDialogVisible, setEditDialogVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<SaleItem | null>(null);

  useEffect(() => {
    loadSaleItems();
  }, [id]);

  useEffect(() => {
    calculateTotal();
  }, [items]);

  const loadSaleItems = async () => {
    try {
      const data = await apiService.getSale(parseInt(id as string)) as Sale;
      if (data && data.items) {
        // Asegurarse de que cada item tenga el subtotal calculado
        const itemsWithSubtotal = data.items.map((item: SaleItem) => ({
          ...item,
          subtotal: (item.precio_unitario * item.cantidad) - (item.descuento || 0)
        }));
        setItems(itemsWithSubtotal);
      }
    } catch (error) {
      console.error('Error cargando artículos de la venta:', error);
    }
  };

  const calculateTotal = () => {
    const newTotal = items.reduce((sum, item) => {
      const itemTotal = (item.precio_unitario * item.cantidad) - (item.descuento || 0);
      return sum + itemTotal;
    }, 0);
    setTotal(newTotal);
  };

  const handleEdit = (item: SaleItem) => {
    setSelectedItem(item);
    setEditDialogVisible(true);
  };

  const handleEditConfirm = (updatedItem: SaleItem) => {
    setItems(items.map(item => 
      item.id === updatedItem.id ? updatedItem : item
    ));
    setEditDialogVisible(false);
    setSelectedItem(null);
  };

  const handleSaveChanges = async () => {
    try {
      await apiService.updateSale(parseInt(id as string), { items });
      router.back();
    } catch (error) {
      console.error('Error actualizando venta:', error);
    }
  };

  const renderItem = ({ item }: { item: SaleItem }) => (
    <View style={styles.row}>
      <Text style={styles.cell}>{item.id}</Text>
      <Text style={styles.cell}>{item.nombre}</Text>
      <Text style={styles.cell}>{item.categoria}</Text>
      <Text style={styles.cell}>${item.precio_unitario.toFixed(2)}</Text>
      <Text style={styles.cell}>{item.cantidad}</Text>
      <Text style={styles.cell}>${(item.precio_unitario * item.cantidad).toFixed(2)}</Text>
      <Text style={styles.cell}>${(item.descuento || 0).toFixed(2)}</Text>
      <Text style={styles.cell}>${item.subtotal.toFixed(2)}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{
          title: 'Detalles de Venta',
          headerStyle: { backgroundColor: '#4a235a' },
          headerTintColor: '#fff'
        }}
      />

      <View style={styles.tableContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.headerCell}>Id</Text>
          <Text style={styles.headerCell}>Nombre</Text>
          <Text style={styles.headerCell}>Categoría</Text>
          <Text style={styles.headerCell}>Precio</Text>
          <Text style={styles.headerCell}>Cantidad</Text>
          <Text style={styles.headerCell}>Subtotal</Text>
          <Text style={styles.headerCell}>Descuento</Text>
          <Text style={styles.headerCell}>Total</Text>
        </View>

        <FlatList
          data={items}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
        />
      </View>

      <View style={styles.footer}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total de la venta: </Text>
          <Text style={styles.totalAmount}>${total.toFixed(2)}</Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.saveButton]}
            onPress={handleSaveChanges}
          >
            <Text style={styles.buttonText}>GUARDAR CAMBIOS</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.cancelButton]}
            onPress={() => router.back()}
          >
            <Text style={styles.buttonText}>CANCELAR</Text>
          </TouchableOpacity>
        </View>
      </View>

      {selectedItem && (
        <EditSaleItemDialog
          visible={editDialogVisible}
          item={selectedItem}
          onClose={() => {
            setEditDialogVisible(false);
            setSelectedItem(null);
          }}
          onConfirm={handleEditConfirm}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4a235a',
    padding: 16,
  },
  tableContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingVertical: 8,
    backgroundColor: '#f0e6f7',
  },
  headerCell: {
    flex: 1,
    fontWeight: 'bold',
    color: '#4a235a',
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingVertical: 8,
    alignItems: 'center',
  },
  cell: {
    flex: 1,
  },
  footer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
  },
  totalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 16,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 4,
    minWidth: 120,
  },
  saveButton: {
    backgroundColor: '#2ecc71',
  },
  cancelButton: {
    backgroundColor: '#e74c3c',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
