import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Picker } from '@react-native-picker/picker';
import { apiService } from '../../services/api';
import type { Category, Product } from '../../types/models';

export default function AddProductScreen() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Product>>({
    nombre: '',
    descripcion: '',
    precio: 0,
    stock: 0,
    categoria_id: undefined // Inicializamos como undefined para forzar la selección
  });
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await apiService.getCategories();
        console.log('Categorías cargadas:', response.data);
        
        if (response.status === 'success' && Array.isArray(response.data) && response.data.length > 0) {
          setCategories(response.data);
          // Establecemos la primera categoría como seleccionada
          setFormData(prev => ({
            ...prev,
            categoria_id: response.data[0].id
          }));
          console.log('Categoría inicial establecida:', response.data[0].id);
        }
      } catch (error) {
        console.error('Error al cargar categorías:', error);
        setError('Error al cargar las categorías');
      }
    };

    fetchCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const response = await apiService.getCategories();
      if (response.status === 'success' && Array.isArray(response.data)) {
        setCategories(response.data);
        if (response.data.length > 0) {
          setFormData(prev => ({ ...prev, categoria_id: response.data[0].id }));
        }
      } else {
        setError('Error al cargar las categorías: formato de respuesta inválido');
      }
    } catch (err) {
      console.error('Error al cargar categorías:', err);
      setError('Error al cargar las categorías');
    }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    if (!formData.nombre?.trim()) {
      setError('El nombre es requerido');
      return;
    }

    if (!formData.categoria_id) {
      setError('La categoría es requerida');
      return;
    }

    try {
      // Crear FormData con todos los campos
      const data = new FormData();
      data.append('nombre', formData.nombre.trim());
      data.append('descripcion', formData.descripcion?.trim() || '');
      data.append('precio', formData.precio?.toString() || '0');
      data.append('stock', formData.stock?.toString() || '0');
      data.append('categoria_id', formData.categoria_id.toString());

      console.log('Datos a enviar:', {
        nombre: formData.nombre,
        descripcion: formData.descripcion,
        precio: formData.precio,
        stock: formData.stock,
        categoria_id: formData.categoria_id
      });

      // Agregar imagen si existe
      if (selectedImage) {
        const imageUri = selectedImage;
        const filename = imageUri.split('/').pop();
        const match = /\.(\w+)$/.exec(filename || '');
        const type = match ? `image/${match[1]}` : 'image';

        data.append('imagen', {
          uri: imageUri,
          name: filename,
          type,
        } as any);
      }

      // Usar fetch directamente con la URL completa
      const apiUrl = 'http://punto-de-venta.test/api/products';
      console.log('URL de la API:', apiUrl);
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'X-Requested-With': 'XMLHttpRequest'
        },
        body: data
      });

      const responseData = await response.json();
      console.log('Respuesta del servidor:', responseData);

      if (response.ok && responseData.status === 'success') {
        router.back();
      } else {
        setError(responseData.mensaje || 'Error al crear el producto');
      }
    } catch (err) {
      console.error('Error al crear producto:', err);
      setError('Error al crear el producto');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Alta de producto</Text>

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      <View style={styles.form}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Nombre del producto</Text>
          <TextInput
            style={styles.input}
            value={formData.nombre}
            onChangeText={(text) => setFormData({ ...formData, nombre: text })}
            placeholder="Ingrese el nombre del producto"
            autoFocus
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Descripción</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={formData.descripcion}
            onChangeText={(text) => setFormData({ ...formData, descripcion: text })}
            placeholder="Ingrese la descripción del producto"
            multiline
            numberOfLines={4}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Precio</Text>
          <TextInput
            style={styles.input}
            value={formData.precio?.toFixed(2)}
            onChangeText={(text) => {
              const value = text.replace(',', '.');
              const precio = parseFloat(value);
              if (!isNaN(precio)) {
                setFormData({ ...formData, precio });
              }
            }}
            placeholder="0.00"
            keyboardType="decimal-pad"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Stock</Text>
          <TextInput
            style={styles.input}
            value={formData.stock?.toString()}
            onChangeText={(text) => setFormData({ ...formData, stock: parseInt(text) || 0 })}
            placeholder="Ingrese el stock"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Categoría</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={formData.categoria_id}
              onValueChange={(itemValue) => {
                const categoriaId = Number(itemValue);
                console.log('Categoría seleccionada:', categoriaId);
                setFormData(prev => ({ ...prev, categoria_id: categoriaId }));
              }}
              style={styles.picker}
            >
              {categories.map((category) => (
                <Picker.Item
                  key={category.id}
                  label={category.nombre}
                  value={category.id}
                />
              ))}
            </Picker>
          </View>
        </View>

        <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
          <Text style={styles.imageButtonText}>
            {selectedImage ? 'Cambiar imagen' : 'Seleccionar imagen'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Crear producto</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 24,
  },
  form: {
    gap: 16,
  },
  formGroup: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#34495e',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#2c3e50',
    borderWidth: 1,
    borderColor: '#dcdde1',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  pickerContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginTop: 4,
  },
  picker: {
    height: 50,
    width: '100%',
  },
  imageButton: {
    backgroundColor: '#3498db',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  imageButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#2ecc71',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  errorContainer: {
    backgroundColor: '#fce4e4',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  errorText: {
    color: '#c0392b',
    fontSize: 14,
    textAlign: 'center',
  },
});
