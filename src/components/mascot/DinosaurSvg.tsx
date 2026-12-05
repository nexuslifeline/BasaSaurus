import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';

import type { MascotExpression } from '@/types/game';

interface DinosaurSvgProps {
  expression?: MascotExpression;
  size?: number;
}

/**
 * Consistent SVG mascot placeholder.
 * Replace with assets/characters/mascot/*.png when final art is ready.
 */
export function DinosaurSvg({
  expression = 'happy',
  size = 160,
}: DinosaurSvgProps) {
  const mouth = getMouthPath(expression);
  const cheekOpacity = expression === 'celebrating' || expression === 'excited' ? 0.9 : 0.55;
  const eyeScale = expression === 'surprised' ? 1.15 : 1;

  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      <Ellipse cx="100" cy="175" rx="52" ry="10" fill="rgba(47,74,42,0.12)" />

      {/* Tail */}
      <Path
        d="M40 118 C18 108, 12 88, 28 78 C40 70, 58 84, 66 98"
        fill="#6BCB77"
      />
      <Path
        d="M34 96 C28 90, 30 82, 38 84"
        fill="#FFD93D"
      />

      {/* Body */}
      <Ellipse cx="104" cy="128" rx="48" ry="40" fill="#5BBF6A" />
      <Ellipse cx="108" cy="136" rx="28" ry="22" fill="#C8EFD0" />

      {/* Legs */}
      <Rect x="78" y="150" width="16" height="22" rx="8" fill="#3D9A4C" />
      <Rect x="112" y="150" width="16" height="22" rx="8" fill="#3D9A4C" />
      <Ellipse cx="86" cy="172" rx="12" ry="6" fill="#2F4A2A" />
      <Ellipse cx="120" cy="172" rx="12" ry="6" fill="#2F4A2A" />

      {/* Arms */}
      <Path d="M62 120 C48 128, 46 142, 58 146" stroke="#3D9A4C" strokeWidth="10" strokeLinecap="round" fill="none" />
      <Path d="M146 118 C160 124, 164 138, 152 144" stroke="#3D9A4C" strokeWidth="10" strokeLinecap="round" fill="none" />

      {/* Head */}
      <Ellipse cx="118" cy="78" rx="42" ry="38" fill="#6BCB77" />
      <Ellipse cx="132" cy="86" rx="18" ry="14" fill="#C8EFD0" />

      {/* Spikes */}
      <Path d="M88 52 L96 28 L108 52 Z" fill="#FFD93D" />
      <Path d="M104 44 L114 18 L124 48 Z" fill="#FF8C42" />
      <Path d="M122 48 L134 26 L142 54 Z" fill="#FFD93D" />

      {/* Eyes */}
      <Circle cx={108} cy={72} r={8 * eyeScale} fill="#FFFFFF" />
      <Circle cx={132} cy={70} r={8 * eyeScale} fill="#FFFFFF" />
      <Circle cx={110} cy={74} r={4.2 * eyeScale} fill="#2F4A2A" />
      <Circle cx={134} cy={72} r={4.2 * eyeScale} fill="#2F4A2A" />
      {expression === 'thinking' ? (
        <Path d="M100 62 Q108 58 116 62" stroke="#2F4A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      ) : null}

      {/* Cheeks */}
      <Circle cx="96" cy="88" r="7" fill="#FF8C42" opacity={cheekOpacity} />
      <Circle cx="148" cy="84" r="7" fill="#FF8C42" opacity={cheekOpacity} />

      {/* Mouth */}
      <Path d={mouth} stroke="#2F4A2A" strokeWidth="3.5" fill="none" strokeLinecap="round" />

      {/* Sparkles for celebrating */}
      {expression === 'celebrating' || expression === 'excited' ? (
        <>
          <Path d="M58 48 L62 56 L70 52 L62 60 L66 68 L58 62 L50 68 L54 60 L46 52 L54 56 Z" fill="#FFD93D" />
          <Path d="M168 40 L171 46 L178 44 L172 50 L175 56 L168 52 L161 56 L164 50 L158 44 L165 46 Z" fill="#FF8C42" />
        </>
      ) : null}
    </Svg>
  );
}

function getMouthPath(expression: MascotExpression): string {
  switch (expression) {
    case 'celebrating':
    case 'excited':
      return 'M112 96 Q124 112 140 94';
    case 'surprised':
      return 'M122 96 a6 7 0 1 0 0.1 0';
    case 'thinking':
      return 'M114 98 Q126 102 138 96';
    case 'encouraging':
      return 'M112 94 Q124 106 138 94';
    case 'happy':
    default:
      return 'M114 96 Q126 108 140 94';
  }
}
