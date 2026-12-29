import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer, DarkTheme} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import PanelScreen from './src/screens/PanelScreen';
import GecmisScreen from './src/screens/GecmisScreen';
import AyarlarScreen from './src/screens/AyarlarScreen';
import {colors} from './src/theme';
import {StoreProvider} from './src/store';

const Tab = createBottomTabNavigator();

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <NavigationContainer theme={DarkTheme}>
        <Tab.Navigator
          screenOptions={{
            headerStyle: {backgroundColor: colors.background},
            headerTintColor: colors.text,
            tabBarStyle: {backgroundColor: colors.surface, height: 72},
            tabBarActiveTintColor: colors.accent,
            tabBarInactiveTintColor: colors.text,
            tabBarLabelStyle: {fontSize: 18, fontWeight: '700'},
            tabBarIconStyle: {display: 'none'},
          }}>
          <Tab.Screen
            name="Panel"
            component={PanelScreen}
            options={{tabBarAccessibilityLabel: 'Panel sekmesi'}}
          />
          <Tab.Screen
            name="Geçmiş"
            component={GecmisScreen}
            options={{tabBarAccessibilityLabel: 'Geçmiş sekmesi'}}
          />
          <Tab.Screen
            name="Ayarlar"
            component={AyarlarScreen}
            options={{tabBarAccessibilityLabel: 'Ayarlar sekmesi'}}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default function Root() {
  return (
    <StoreProvider>
      <App />
    </StoreProvider>
  );
}
