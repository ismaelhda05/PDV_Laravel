import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Picker } from '@react-native-picker/picker';
import { apiService } from '../../services/api';
import type { Category, Product } from '../../types/models';

export default function EditProductScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Product>>({
    nombre: '',
    descripcion: '',
    precio: 0,
    stock: 0,
    categoria_id: 0,
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCategories();
    loadProduct();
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

  const loadProduct = async () => {
    try {
      const response = await apiService.getProduct(Number(id));
      if (response.status === 'success' && response.data) {
        setFormData({
          nombre: response.data.nombre,
          descripcion: response.data.descripcion,
          precio: response.data.precio,
          stock: response.data.stock,
          categoria_id: response.data.categoria_id,
        });
        if (response.data.imagen_url) {
          setSelectedImage(response.data.imagen_url);
        }
      }
    } catch (err) {
      setError('Error al cargar el producto');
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
    try {
      const data = new FormData();
      data.append('nombre', formData.nombre || '');
      data.append('descripcion', formData.descripcion || '');
      data.append('precio', formData.precio?.toString() || '0');
      data.append('stock', formData.stock?.toString() || '0');
      data.append('categoria_id', formData.categoria_id?.toString() || '0');

      if (selectedImage && !selectedImage.startsWith('http')) {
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

      const response = await apiService.updateProduct(Number(id), data);
      if (response.status === 'success') {
        router.back();
      } else {
        setError(response.mensaje || 'Error al actualizar el producto');
      }
    } catch (err) {
      setError('Error al actualizar el producto');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Editar producto</Text>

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
            value={formData.precio?.toString()}
            onChangeText={(text) => setFormData({ ...formData, precio: parseFloat(text) || 0 })}
            placeholder="Ingrese el precio"
            keyboardType="numeric"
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
              onValueChange={(itemValue) =>
                setFormData({ ...formData, categoria_id: itemValue })
              }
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

        {selectedImage && (
          <Image source={{ uri: selectedImage }} style={styles.imagePreview} />
        )}

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Guardar cambios</Text>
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
    borderColor: '#dcdde1',
    overflow: 'hidden',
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
  imagePreview: {
    width: '100%',
    height: 200,
    marginTop: 12,
    borderRadius: 8,
    backgroundColor: '#dcdde1',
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
