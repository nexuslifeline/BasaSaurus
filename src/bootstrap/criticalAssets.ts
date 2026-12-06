import { Asset } from 'expo-asset';

/**
 * First-paint art for home + map. Loaded while the native splash is held
 * so the first screen doesn’t pop in empty after hide.
 */
const CRITICAL_ASSETS = [
  require('../../assets/characters/home-scene.png'),
  require('../../assets/characters/map-scene.png'),
  require('../../assets/brand/basasaurus-wordmark.png'),
  require('../../assets/brand/tara-magbasa-tagline.png'),
  require('../../assets/characters/mascot/bibo-wave.png'),
  require('../../assets/characters/mascot/bibo-excited.png'),
  require('../../assets/activities/syllables.png'),
  require('../../assets/activities/build-word.png'),
  require('../../assets/activities/guess-word.png'),
  require('../../assets/activities/find-picture.png'),
  require('../../assets/activities/basahin-kard.png'),
  require('../../assets/activities/sentences.png'),
];

/** Resolve + decode critical images. Never throws — boot must continue. */
export async function loadCriticalAssets(): Promise<void> {
  try {
    await Asset.loadAsync(CRITICAL_ASSETS);
  } catch {
    // Offline / partial bundle — first paint may decode lazily.
  }
}
