import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Drawer } from 'expo-router/drawer';
import { ColorValue } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          headerStyle: {
            backgroundColor: '#47F',
          },
          headerTintColor: 'white',
          drawerStyle: {
            backgroundColor: '#444',
            width: 200,
          },
          drawerActiveTintColor: '#FFF',
          drawerInactiveTintColor: '#ABB',
        }}
      >
        <Drawer.Screen
          name="index"
          options={{
            title: 'Home Screen',
            drawerLabel: 'Home',
            drawerIcon: ({ color, size }: { color: ColorValue; size: number }) => (
              <FontAwesome name="home" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="arith"
          options={{
            title: 'Arithmetic Screen',
            drawerLabel: 'Arithmetic',
            drawerIcon: ({ color, size }: { color: ColorValue; size: number }) => (
              <FontAwesome name="book" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="form"
          options={{
            title: 'My Form',
            drawerLabel: 'Form',
            drawerIcon: ({ color, size }: { color: ColorValue; size: number }) => (
              <FontAwesome name="laptop" size={size} color={color} />
            ),
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}

