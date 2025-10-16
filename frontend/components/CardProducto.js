import React from 'react';
import { Card, IconButton, Paragraph } from 'react-native-paper';
import { View } from 'react-native';

export default function CardProducto({ producto, onEdit, onDelete }) {
  return (
    <Card style={{ margin: 8 }}>
      <Card.Title title={producto.nombre} subtitle={`${producto.tipo} • ${producto.almacen || 'Sin almacén'}`} />
      <Card.Content>
        <Paragraph>Cantidad: {producto.cantidad}</Paragraph>
      </Card.Content>
      <Card.Actions>
        <IconButton icon="pencil" onPress={() => onEdit(producto)} />
        <IconButton icon="delete" onPress={() => onDelete(producto.id)} />
      </Card.Actions>
    </Card>
  );
}
