import React, { useState, useContext } from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button, Title } from 'react-native-paper';
import { AuthContext } from '../../App'; 
export default function LoginScreen() {
  const { setUser } = useContext(AuthContext);
  const [username, setUsername] = useState('');

  const login = () => {
    if (!username.trim()) {
      alert('Ingrese un nombre de usuario');
      return;
    }
    setUser({ name: username.trim() });
  };

  return (
    <View style={styles.container}>
      <Title style={styles.title}>Bebidas Andinas - Login</Title>
      <TextInput
        label="Usuario"
        value={username}
        onChangeText={setUsername}
        mode="outlined"
        style={styles.input}
      />
      <Button
        mode="contained"
        onPress={login}
        style={styles.button}
      >
        Ingresar
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f7f7f7',
    padding: 20,
  },
  title: {
    marginBottom: 24,
  },
  input: {
    width: '90%',
    marginTop: 12,
  },
  button: {
    marginTop: 20,
    width: '90%',
    borderRadius: 10,
    paddingVertical: 6,
  },
});
