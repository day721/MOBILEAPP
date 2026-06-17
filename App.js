import React, { useState } from 'react';
import { Provider as PaperProvider, MD3LightTheme as DefaultTheme, BottomNavigation } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import ExplorerScreen from './screens/ExplorerScreen';
import LookupScreen from './screens/LookupScreen';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#1abc9c',
    secondary: '#1f538d',
  },
};

export default function App() {
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'explorer', title: 'Explorer', focusedIcon: 'database-search' },
    { key: 'lookup', title: 'LookUP', focusedIcon: 'file-find' },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    explorer: ExplorerScreen,
    lookup: LookupScreen,
  });

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <NavigationContainer>
          <BottomNavigation
            navigationState={{ index, routes }}
            onIndexChange={setIndex}
            renderScene={renderScene}
            barStyle={{ backgroundColor: '#ffffff' }}
            activeColor="#1abc9c"
          />
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
