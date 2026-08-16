import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

export default function App() {
  const categorias = [
    'Vehículos',
    'Celulares',
    'Hogar',
    'Electrónica',
    'Ropa',
    'Otros',
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView contentContainerStyle={styles.container}>
        
        <View style={styles.header}>
          <Text style={styles.logo}>Mercado Paisa</Text>
          <Text style={styles.subtitle}>
            Compra y vende fácil en Medellín
          </Text>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchText}>
            🔎  Buscar productos...
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          Categorías
        </Text>

        <View style={styles.categories}>
          {categorias.map((categoria) => (
            <TouchableOpacity
              key={categoria}
              style={styles.category}
            >
              <Text style={styles.categoryText}>
                {categoria}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>
            ¡Bienvenido a Mercado Paisa!
          </Text>

          <Text style={styles.welcomeText}>
            Encuentra productos nuevos y usados publicados
            por vendedores de tu zona.
          </Text>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>
              Publicar producto
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F6F8',
  },

  container: {
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    marginTop: 15,
    marginBottom: 20,
  },

  logo: {
    fontSize: 30,
    fontWeight: '800',
    color: '#1B5E20',
  },

  subtitle: {
    marginTop: 5,
    fontSize: 15,
    color: '#666666',
  },

  searchBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#E2E2E2',
  },

  searchText: {
    color: '#777777',
    fontSize: 16,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: '700',
    marginBottom: 12,
    color: '#222222',
  },

  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 25,
  },

  category: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 13,
    paddingHorizontal: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E2E2',
    marginRight: 10,
    marginBottom: 10,
  },

  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },

  welcomeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 22,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },

  welcomeTitle: {
    fontSize: 21,
    fontWeight: '700',
    color: '#222222',
    marginBottom: 8,
  },

  welcomeText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#666666',
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#1B5E20',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});