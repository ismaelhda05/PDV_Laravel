import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialIcons name="store" size={64} color="#4a235a" />
        <ThemedText style={styles.title}>Punto de Venta</ThemedText>
        <ThemedText style={styles.subtitle}>Sistema de Gestión Comercial</ThemedText>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <MaterialIcons name="inventory" size={32} color="#4a235a" />
          <ThemedText style={styles.statTitle}>Productos registrados</ThemedText>
          <ThemedText style={styles.statValue}>...</ThemedText>
        </View>

        <View style={styles.statCard}>
          <MaterialIcons name="point-of-sale" size={32} color="#4a235a" />
          <ThemedText style={styles.statTitle}>Ventas Hoy</ThemedText>
          <ThemedText style={styles.statValue}>0</ThemedText>
        </View>

        <View style={styles.statCard}>
          <MaterialIcons name="trending-up" size={32} color="#4a235a" />
          <ThemedText style={styles.statTitle}>Ingresos</ThemedText>
          <ThemedText style={styles.statValue}>$1 peso</ThemedText>
        </View>
      </View>

      <View style={styles.quickActions}>
        <ThemedText style={styles.sectionTitle}>Acciones Rápidas</ThemedText>
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.replace("/sale" as any)}>
            <MaterialIcons name="add-shopping-cart" size={32} color="#fff" />
            <ThemedText style={styles.actionText}>Nueva venta</ThemedText>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.replace("/products" as any)}>
            <MaterialIcons name="inventory" size={32} color="#fff" />
            <ThemedText style={styles.actionText}>Productos</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.replace("/categories" as any)}>
            <MaterialIcons name="category" size={32} color="#fff" />
            <ThemedText style={styles.actionText}>Categorías</ThemedText>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.replace("/registration" as any)}>
            <MaterialIcons name="receipt" size={32} color="#fff" />
            <ThemedText style={styles.actionText}>Ver Reportes</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4a235a',
    marginTop: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  statCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statTitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4a235a',
    marginTop: 4,
  },
  quickActions: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4a235a',
    marginBottom: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
  },
  actionButton: {
    alignItems: 'center',
    backgroundColor: '#4a235a',
    padding: 16,
    borderRadius: 12,
    flex: 1,
    minWidth: '23%',
    marginHorizontal: 4,
  },
  actionText: {
    color: '#fff',
    marginTop: 8,
    fontSize: 12,
    textAlign: 'center',
  },
});
