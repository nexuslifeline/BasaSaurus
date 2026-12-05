import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  useFonts,
  Fredoka_600SemiBold,
  Fredoka_700Bold,
} from '@expo-google-fonts/fredoka';
import {
  Nunito_600SemiBold,
  Nunito_700Bold,
} from '@expo-google-fonts/nunito';

import { loadCriticalAssets } from '@/bootstrap/criticalAssets';
import { colors } from '@/constants/colors';
import { ProgressProvider } from '@/providers/ProgressProvider';

SplashScreen.preventAutoHideAsync().catch(() => undefined);

/** Keep home under nested routes so back has a real parent on web. */
export const unstable_settings = {
  anchor: 'home',
};

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Fredoka_600SemiBold,
    Fredoka_700Bold,
    Nunito_600SemiBold,
    Nunito_700Bold,
  });
  const [assetsReady, setAssetsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    void loadCriticalAssets().then(() => {
      if (!cancelled) {
        setAssetsReady(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const ready = fontsLoaded && assetsReady;

  useEffect(() => {
    if (!ready) {
      return;
    }
    // Native splash stays up until fonts + first-paint art are ready —
    // no ActivityIndicator flash between splash and home.
    SplashScreen.hideAsync().catch(() => undefined);
  }, [ready]);

  if (!ready) {
    return null;
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <ProgressProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'fade',
            contentStyle: { backgroundColor: colors.sky },
          }}
        />
      </ProgressProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.sky,
  },
});
