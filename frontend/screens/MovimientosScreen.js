import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, TextInput, Title, RadioButton, Paragraph } from 'react-native-paper';
import axios from 'axios';
//const API = 'http://10.200.1.50:3000'; 
const API = 'http://localhost:3000';

export default function MovimientosScreen() {
  const [productos, setProductos] = useState([]);
  const [productoId, setProductoId] = useState('');
  const [tipo, setTipo] = useState('Entrada');
  const [cantidad, setCantidad] = useState('0');

  useEffect(() => {
    axios.get(`${API}/productos`).then(r => setProductos(r.data)).catch(()=>alert('Error al cargar productos'));
  }, []);

  const registrar = async () => {
    if (!productoId) return alert('ID producto requerido');
    try {
      await axios.post(`${API}/movimientos`, {
        productoId: parseInt(productoId,10),
        tipoMovimiento: tipo,
        cantidad: parseInt(cantidad,10)
      });
      alert('Movimiento registrado');
    } catch (err) {
      alert('Error al registrar movimiento');
    }
  };

  return (
    <View style={{ padding:16 }}>
      <Title>Registrar Movimiento</Title>
      <TextInput label="ID Producto" value={productoId} onChangeText={setProductoId} style={{ marginVertical:8 }} />
      <TextInput label="Cantidad" value={cantidad} keyboardType="numeric" onChangeText={setCantidad} style={{ marginVertical:8 }} />
      <RadioButton.Group onValueChange={v => setTipo(v)} value={tipo}>
        <RadioButton.Item label="Entrada" value="Entrada" />
        <RadioButton.Item label="Salida" value="Salida" />
      </RadioButton.Group>
      <Button mode="contained" onPress={registrar}>Registrar</Button>

      <Paragraph style={{ marginTop: 12 }}>Nota: puedes ver los productos y sus IDs en la pantalla Productos.</Paragraph>
    </View>
  );
}
