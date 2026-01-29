import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal } from 'react-native';

interface SaleItem {
  id: number;
  nombre: string;
  categoria: string;
  precio_unitario: number;
  cantidad: number;
  subtotal: number;
  descuento: number;
}

interface EditSaleItemDialogProps {
  visible: boolean;
  item: SaleItem;
  onClose: () => void;
  onConfirm: (updatedItem: SaleItem) => void;
}

export default function EditSaleItemDialog({
  visible,
  item,
  onClose,
  onConfirm
}: EditSaleItemDialogProps) {
  const [editedItem, setEditedItem] = useState<SaleItem>(item);

  const handleUpdate = () => {
    const updatedItem = {
      ...editedItem,
      subtotal: editedItem.precio_unitario * editedItem.cantidad
    };
    onConfirm(updatedItem);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >
      <View style={styles.overlay}>
        <View style={styles.dialog}>
          <Text style={styles.title}>EDITAR PRODUCTO DE COMPRA</Text>

          <View style={styles.formRow}>
            <Text style={styles.label}>ID:</Text>
            <TextInput
              style={[styles.input, styles.disabledInput]}
              value={editedItem.id.toString()}
              editable={false}
            />
          </View>

          <View style={styles.formRow}>
            <Text style={styles.label}>Nombre:</Text>
            <TextInput
              style={[styles.input, styles.disabledInput]}
              value={editedItem.nombre}
              editable={false}
            />
          </View>

          <View style={styles.formRow}>
            <Text style={styles.label}>Precio unitario:</Text>
            <TextInput
              style={[styles.input, styles.disabledInput]}
              value={editedItem.precio_unitario.toString()}
              editable={false}
            />
          </View>

          <View style={styles.formRow}>
            <Text style={styles.label}>Cantidad:</Text>
            <TextInput
              style={styles.input}
              value={editedItem.cantidad.toString()}
              onChangeText={(text) => setEditedItem({ 
                ...editedItem, 
                cantidad: parseInt(text) || 0 
              })}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.formRow}>
            <Text style={styles.label}>Descuento por unidad:</Text>
            <TextInput
              style={styles.input}
              value={editedItem.descuento.toString()}
              onChangeText={(text) => setEditedItem({ 
                ...editedItem, 
                descuento: parseFloat(text) || 0 
              })}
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
              onPress={onClose}
            >
              <Text style={styles.buttonText}>CANCELAR</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dialog: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 24,
    width: '80%',
    maxWidth: 500,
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
  },
  disabledInput: {
    backgroundColor: '#f9f9f9',
    color: '#666',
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
