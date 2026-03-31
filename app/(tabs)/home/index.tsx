import AppLayout from '@/components/layout/AppLayout';
import { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';

const DATA = [
  { id: '1', title: 'Produto 1' },
  { id: '2', title: 'Produto 2' },
  { id: '3', title: 'Produto 3' },
  { id: '4', title: 'Produto 4' },
];

export default function HomeScreen() {
  const [search, setSearch] = useState('');

  const filteredData = DATA.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>

      <View style={styles.header}>
        <Text style={styles.title}>👋 Bem-vindo</Text>
        <Text style={styles.subtitle}>
          Encontre o que você precisa
        </Text>
      </View>

      <TextInput
        placeholder="Buscar..."
        value={search}
        onChangeText={setSearch}
        style={styles.input}
      />

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardText}>{item.title}</Text>
          </View>
        )}
      />

    </AppLayout>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: 10,
    marginBottom: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
  },

  subtitle: {
    fontSize: 14,
    color: '#666',
  },

  input: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
  },

  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 3,
  },

  cardText: {
    fontSize: 16,
  },
});