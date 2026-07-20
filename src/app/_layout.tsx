import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Drawer } from 'expo-router/drawer';
import { ColorValue, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1a1a2e',
            elevation: 8,
            shadowColor: '#4361ee',
            shadowOpacity: 0.5,
            shadowRadius: 8,
          },
          headerTintColor: '#e0e0ff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
            letterSpacing: 1,
          },
          drawerStyle: {
            backgroundColor: '#16213e',
            width: 220,
          },
          drawerActiveTintColor: '#4cc9f0',
          drawerInactiveTintColor: '#8892b0',
          drawerActiveBackgroundColor: 'rgba(76,201,240,0.15)',
          drawerItemStyle: {
            borderRadius: 10,
            marginVertical: 2,
          },
          drawerLabelStyle: {
            fontSize: 15,
            fontWeight: '600',
            letterSpacing: 0.5,
          },
        }}
      >
        <Drawer.Screen
          name="index"
          options={{
            title: 'Counter',
            drawerLabel: 'Counter',
            drawerIcon: ({ color, size }: { color: ColorValue; size: number }) => (
              <FontAwesome name="sort-numeric-asc" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="arith"
          options={{
            title: 'Arithmetic',
            drawerLabel: 'Arithmetic',
            drawerIcon: ({ color, size }: { color: ColorValue; size: number }) => (
              <FontAwesome name="calculator" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="form"
          options={{
            title: 'CED Form',
            drawerLabel: 'CED Form',
            drawerIcon: ({ color, size }: { color: ColorValue; size: number }) => (
              <FontAwesome name="wpforms" size={size} color={color} />
            ),
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}
