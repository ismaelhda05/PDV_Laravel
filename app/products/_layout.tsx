import { Stack } from 'expo-router';
import React from 'react';

export default function ProductsLayout() {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: '#4a235a' },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontSize: 20,
        fontWeight: 'bold',
      },
    }}>
      <Stack.Screen
        name="index"
        options={{
          title: 'Productos',
        }}
      />
      <Stack.Screen
        name="add"
        options={{
          title: 'Alta de producto',
        }}
      />
      <Stack.Screen
        name="edit"
        options={{
          title: 'Editar Producto',
        }}
      />
    </Stack>
  );
}
