import React, { useState, createContext } from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';


import LoginScreen from './frontend/screens/LoginScreen';
import ProductosScreen from './frontend/screens/ProductosScreen';
import RegistroScreen from './frontend/screens/RegistroScreen';
import MovimientosScreen from './frontend/screens/MovimientosScreen';
import ReporteScreen from './frontend/screens/ReporteScreen';

export const AuthContext = createContext();

const Drawer = createDrawerNavigator();

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <PaperProvider>
      <AuthContext.Provider value={{ user, setUser }}>
        <NavigationContainer>
          {user ? (
            <Drawer.Navigator
              initialRouteName="Productos"
              screenOptions={{
                headerStyle: { backgroundColor: '#1976D2' },
                headerTintColor: '#fff',
                drawerActiveTintColor: '#1976D2',
                drawerLabelStyle: { fontSize: 16 },
              }}
            >
              <Drawer.Screen name="Productos" component={ProductosScreen} />
              <Drawer.Screen name="Registrar" component={RegistroScreen} />
              <Drawer.Screen name="Movimientos" component={MovimientosScreen} />
              <Drawer.Screen name="Reporte" component={ReporteScreen} />
            </Drawer.Navigator>
          ) : (
            <LoginScreen />
          )}
        </NavigationContainer>
      </AuthContext.Provider>
    </PaperProvider>
  );
}
