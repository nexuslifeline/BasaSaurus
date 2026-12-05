import { type ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { useContentLayout } from '@/hooks/useContentLayout';

interface ContentFrameProps {
  children: ReactNode;
  style?: ViewStyle;
}

/** Centers children and caps width on tablet so buttons don't go edge-to-edge. */
export function ContentFrame({ children, style }: ContentFrameProps) {
  const { contentMaxWidth } = useContentLayout();

  return (
    <View style={[styles.frame, contentMaxWidth ? { maxWidth: contentMaxWidth } : null, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    flex: 1,
    width: '100%',
    alignSelf: 'center',
  },
});
