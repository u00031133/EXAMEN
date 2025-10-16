import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Appbar, Searchbar, FAB } from 'react-native-paper';
import axios from 'axios';
import CardProducto from '../components/CardProducto';

//const API = 'http://10.200.1.50:3000'; 

const API = 'http://localhost:3000';

export default function ProductosScreen({ navigation }) {
  const [productos, setProductos] = useState([]);
  const [query, setQuery] = useState('');

  const fetchProductos = async () => {
    try {
      const res = await axios.get(`${API}/productos`);
      setProductos(res.data);
    } catch (err) {
      console.error(err);
      alert('Error al obtener productos');
    }
  };

  useEffect(() => { fetchProductos(); }, []);

  const eliminar = async (id) => {
    try {
      await axios.delete(`${API}/productos/${id}`);
      fetchProductos();
    } catch (err) {
      alert('Error al eliminar');
    }
  };

  const onEdit = (producto) => navigation.navigate('Registrar', { producto });

  const filtered = productos.filter(p => p.nombre.toLowerCase().includes(query.toLowerCase()));

  return (
    <View style={{ flex:1 }}>
      <Appbar.Header>
        <Appbar.Content title="Productos" />
      </Appbar.Header>
      <Searchbar placeholder="Buscar" value={query} onChangeText={setQuery} />
      <FlatList
        data={filtered}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <CardProducto producto={item} onEdit={onEdit} onDelete={eliminar} />
        )}
      />
      <FAB icon="plus" style={styles.fab} onPress={() => navigation.navigate('Registrar')} />
    </View>
  );
}

const styles = StyleSheet.create({
  fab: { position: 'absolute', right: 16, bottom: 16 }
});
