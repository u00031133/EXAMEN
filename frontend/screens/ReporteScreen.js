import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';
import axios from 'axios';
//const API = 'http://10.200.1.50:3000'; 
const API = 'http://localhost:3000';

export default function ReporteScreen() {
  const [report, setReport] = useState([]);
  useEffect(() => {
    axios.get(`${API}/reporte`).then(r => setReport(r.data)).catch(()=>alert('Error al cargar reporte'));
  }, []);

  return (
    <View style={{ flex:1, padding:8 }}>
      <Title>Stock por Almacén</Title>
      <FlatList
        data={report}
        keyExtractor={(item, idx) => idx.toString()}
        renderItem={({ item }) => (
          <Card style={{ marginVertical:8 }}>
            <Card.Content>
              <Paragraph>{item.almacen}: {item.total}</Paragraph>
            </Card.Content>
          </Card>
        )}
      />
    </View>
  );
}
