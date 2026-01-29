import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { apiService } from '../../services/api';
import type { Category } from '../../types/models';

export default function CategoriesScreen() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const response = await apiService.getCategories();
      if (response.status === 'success' && response.data) {
        setCategories(response.data);
      }
    } catch (err) {
      setError('Error al cargar las categorías');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const response = await apiService.deleteCategory(id);
      if (response.status === 'success') {
        loadCategories();
      } else {
        setError(response.mensaje || 'Error al eliminar la categoría');
      }
    } catch (err) {
      setError('Error al eliminar la categoría');
    }
  };

  const filteredCategories = categories.filter(category =>
    category.nombre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
        onPress={() => router.replace('/')}
           style={styles.backButton}>
          <Text style={styles.backButtonText}>← Volver</Text>
        </TouchableOpacity>
        <Link href="/categories/add" asChild>
          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addButtonText}>Alta de categoría</Text>
          </TouchableOpacity>
        </Link>
      </View>

      <Text style={styles.subtitle}>Lista de categorías</Text>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por nombre..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      <View style={styles.tableHeader}>
        <Text style={[styles.columnHeader, styles.idColumn]}>Id</Text>
        <Text style={[styles.columnHeader, styles.nameColumn]}>Nombre</Text>
        <Text style={[styles.columnHeader, styles.productsColumn]}>Productos Asociados</Text>
        <Text style={[styles.columnHeader, styles.actionsColumn]}>Acciones</Text>
      </View>

      <ScrollView style={styles.tableContent}>
        {filteredCategories.map((category) => (
          <View key={category.id} style={styles.tableRow}>
            <Text style={[styles.cell, styles.idColumn]}>{category.id}</Text>
            <Text style={[styles.cell, styles.nameColumn]}>{category.nombre}</Text>
            <Text style={[styles.cell, styles.productsColumn]}>
              {category.productos_count || 0}
            </Text>
            <View style={[styles.cell, styles.actionsColumn, styles.actionsContainer]}>
              <TouchableOpacity
                onPress={() => router.push({
                  pathname: '/categories/edit',
                  params: { id: category.id }
                })}
                style={[styles.actionButton, styles.editButton]}
              >
                <Text style={styles.actionButtonText}>✎</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleDelete(category.id)}
                style={[styles.actionButton, styles.deleteButton]}
              >
                <Text style={styles.actionButtonText}>×</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4A235A',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 18,
  },
  addButton: {
    backgroundColor: '#9B59B6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 4,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  subtitle: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 16,
  },
  searchContainer: {
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 4,
    padding: 8,
    fontSize: 16,
  },
  errorContainer: {
    backgroundColor: '#FADBD8',
    padding: 12,
    borderRadius: 4,
    marginBottom: 16,
  },
  errorText: {
    color: '#C0392B',
    fontSize: 14,
    textAlign: 'center',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  columnHeader: {
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  tableContent: {
    flex: 1,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  tableRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#E8E8E8',
    padding: 12,
  },
  cell: {
    color: '#2C3E50',
  },
  idColumn: {
    flex: 1,
  },
  nameColumn: {
    flex: 3,
  },
  productsColumn: {
    flex: 2,
    textAlign: 'center',
  },
  actionsColumn: {
    flex: 2,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  actionButton: {
    width: 30,
    height: 30,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 18,
  },
  editButton: {
    backgroundColor: '#9B59B6',
  },
  deleteButton: {
    backgroundColor: '#E74C3C',
  },
});
