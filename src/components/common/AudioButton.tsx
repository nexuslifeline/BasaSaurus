import { Volume2 } from 'lucide-react-native';

import { IconButton } from '@/components/common/IconButton';
import { colors } from '@/constants/colors';

interface AudioButtonProps {
  onPress: () => void;
}

export function AudioButton({ onPress }: AudioButtonProps) {
  return (
    <IconButton
      icon={Volume2}
      onPress={onPress}
      accessibilityLabel="Pakinggan"
      color={colors.white}
      backgroundColor={colors.secondary}
      size={26}
    />
  );
}
