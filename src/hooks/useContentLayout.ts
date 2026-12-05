import { useWindowDimensions } from 'react-native';

import { spacing } from '@/constants/spacing';

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/** Phone-first layout helpers for tablet width + landscape height. */
export function useContentLayout() {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const isWide = width >= 768;
  /** Landscape phones are short; also catch short portrait devices. */
  const isShort = isLandscape || height < 720;

  /** Home hero is a single centered BasaSaurus (friends peek from edges). */
  const contentMaxWidth = isWide ? (isLandscape ? 960 : 560) : undefined;
  const frameWidth = contentMaxWidth ? Math.min(width, contentMaxWidth) : width;
  const usableHomeWidth = Math.max(240, frameWidth - spacing.lg * 2);
  /** Portrait: mascot owns the middle; leave room for wordmark + CTA. */
  const homeMascotSize = Math.round(
    clamp(
      isLandscape
        ? Math.min(usableHomeWidth / 1.7, height * 0.62)
        : Math.min(usableHomeWidth / 1.35, height * 0.42),
      isLandscape ? 170 : 230,
      isWide ? (isLandscape ? 320 : 380) : isLandscape ? 230 : 320,
    ),
  );

  return {
    width,
    height,
    isLandscape,
    isWide,
    isShort,
    /** Centered column; wider in landscape so side-by-side layouts can breathe. */
    contentMaxWidth,
    /** Mascot for intro/result. */
    introMascotSize: isLandscape
      ? isWide
        ? 220
        : 140
      : isWide
        ? 280
        : isShort
          ? 168
          : 220,
    homeMascotSize,
    /** Word / picture illustration size. */
    illustrationSize: isLandscape ? (isWide ? 110 : 88) : 140,
    bubbleMaxWidth: isLandscape ? (isWide ? 360 : 300) : isWide ? 420 : 320,
    headerSpacing: isLandscape ? 8 : 16,
    needsScroll: isShort,
  };
}
