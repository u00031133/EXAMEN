import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import axios from 'axios';
//const API = 'http://10.200.1.50:3000'; 
const API = 'http://localhost:3000';


export default function RegistroScreen({ route, navigation }) {
  const producto = route.params?.producto;
  const [nombre, setNombre] = useState(producto?.nombre || '');
  const [tipo, setTipo] = useState(producto?.tipo || '');
  const [cantidad, setCantidad] = useState(producto?.cantidad?.toString() || '0');
  const [almacen, setAlmacen] = useState(producto?.almacen || '');

  const guardar = async () => {
    if (!nombre.trim()) return alert('Nombre requerido');
    const body = { nombre, tipo, cantidad: parseInt(cantidad,10) || 0, almacen };
    try {
      if (producto) {
        await axios.put(`${API}/productos/${producto.id}`, body);
      } else {
        await axios.post(`${API}/productos`, body);
      }
      navigation.navigate('Productos');
    } catch (err) {
      alert('Error al guardar');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput label="Nombre" value={nombre} onChangeText={setNombre} style={styles.input} />
      <TextInput label="Tipo" value={tipo} onChangeText={setTipo} style={styles.input} />
      <TextInput label="Cantidad" keyboardType="numeric" value={cantidad} onChangeText={setCantidad} style={styles.input} />
      <TextInput label="Almacén" value={almacen} onChangeText={setAlmacen} style={styles.input} />
      <Button mode="contained" onPress={guardar} style={{ marginTop: 12 }}>Guardar</Button>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex:1, padding:16 }, input: { marginVertical:8 } });
