import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Stack, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { apiService } from '../../services/api';
import DeleteUserDialog from './DeleteUserDialog';

interface User {
  id: number;
  nombre: string;
  email: string;
  telefono: string;
}

export default function UsersScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await apiService.getUsers();
      setUsers(data);
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  const handleEdit = (userId: number) => {
    router.push(`/users/edit?id=${userId}`);
  };

  const handleDelete = (userId: number) => {
    setSelectedUserId(userId);
    setDeleteDialogVisible(true);
  };

  const handleDeleteConfirm = () => {
    setDeleteDialogVisible(false);
    setSelectedUserId(null);
    loadUsers(); // Refresh the list
  };

  const renderItem = ({ item }: { item: User }) => (
    <View style={styles.row}>
      <TouchableOpacity style={styles.editButton} onPress={() => handleEdit(item.id)}>
        <Ionicons name="pencil" size={20} color="#333" />
      </TouchableOpacity>
      <Text style={styles.cell}>{item.id}</Text>
      <Text style={styles.cell}>{item.nombre}</Text>
      <Text style={styles.cell}>{item.email}</Text>
      <Text style={styles.cell}>{item.telefono}</Text>
      <TouchableOpacity style={styles.deleteButton} onPress={() => handleDelete(item.id)}>
        <Ionicons name="trash" size={20} color="#333" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{
          title: 'Usuarios',
          headerStyle: { backgroundColor: '#4a235a' },
          headerTintColor: '#fff'
        }}
      />
      
      <View style={styles.searchContainer}>
        <Text style={styles.title}>Usuarios existentes</Text>
        <View style={styles.searchBox}>
          <Text>Buscador: </Text>
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Buscar usuarios..."
          />
        </View>
      </View>

      <View style={styles.tableContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.headerCell}>Id</Text>
          <Text style={styles.headerCell}>Nombre</Text>
          <Text style={styles.headerCell}>Email</Text>
          <Text style={styles.headerCell}>Teléfono</Text>
        </View>

        <FlatList
          data={users.filter(user => 
            user.nombre.toLowerCase().includes(searchQuery.toLowerCase())
          )}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
        />
      </View>

      <TouchableOpacity 
        style={styles.addButton}
        onPress={() => router.push('/users/add')}
      >
        <Ionicons name="add" size={24} color="white" />
        <Text style={styles.addButtonText}>Agregar usuario</Text>
      </TouchableOpacity>

      <DeleteUserDialog
        visible={deleteDialogVisible}
        userId={selectedUserId}
        onClose={() => {
          setDeleteDialogVisible(false);
          setSelectedUserId(null);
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
    padding: 16,
  },
  title: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 16,
  },
  searchContainer: {
    marginBottom: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    padding: 4,
  },
  tableContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
  },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingVertical: 8,
  },
  headerCell: {
    flex: 1,
    fontWeight: 'bold',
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
  editButton: {
    padding: 4,
  },
  deleteButton: {
    padding: 4,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2ecc71',
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 16,
  },
});
