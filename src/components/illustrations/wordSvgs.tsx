import { Circle, Ellipse, Path, Rect } from 'react-native-svg';

import { colors } from '@/constants/colors';

/** Clear, kid-friendly SVG stand-ins until 3D PNGs are registered. */
export function renderWordSvg(imageKey: string) {
  switch (imageKey) {
    case 'pusa':
      return (
        <>
          <Path d="M122 100 C148 88, 152 58, 136 50 C130 78, 120 94, 108 104" fill="#E07A3D" />
          <Ellipse cx="78" cy="108" rx="40" ry="28" fill="#FF9F43" />
          <Circle cx="78" cy="68" r="30" fill="#FF9F43" />
          <Path d="M52 48 L44 18 L70 42 Z" fill="#FF9F43" />
          <Path d="M104 48 L116 18 L86 42 Z" fill="#FF9F43" />
          <Path d="M54 40 L52 28 L64 38 Z" fill="#FFD7B5" />
          <Path d="M102 40 L110 28 L92 38 Z" fill="#FFD7B5" />
          <Ellipse cx="78" cy="78" rx="14" ry="10" fill="#FFD7B5" />
          <Circle cx="66" cy="64" r="5" fill={colors.text} />
          <Circle cx="90" cy="64" r="5" fill={colors.text} />
          <Path d="M78 74 L74 80 L78 78 L82 80 Z" fill="#E06F24" />
          <Path d="M46 76 H64 M46 84 H62 M112 76 H94 M112 84 H96" stroke={colors.text} strokeWidth="2.5" strokeLinecap="round" />
          <Path d="M70 86 Q78 93 86 86" stroke={colors.text} strokeWidth="2.5" fill="none" />
          <Path d="M58 120 Q50 136 42 144" stroke="#E07A3D" strokeWidth="9" strokeLinecap="round" fill="none" />
          <Path d="M98 120 Q106 136 114 144" stroke="#E07A3D" strokeWidth="9" strokeLinecap="round" fill="none" />
        </>
      );

    case 'aso':
      return (
        <>
          <Ellipse cx="84" cy="108" rx="38" ry="26" fill="#D7A86E" />
          <Circle cx="70" cy="70" r="28" fill="#D7A86E" />
          <Ellipse cx="48" cy="78" rx="10" ry="16" fill="#C4894A" />
          <Ellipse cx="92" cy="76" rx="10" ry="16" fill="#C4894A" />
          <Ellipse cx="70" cy="84" rx="14" ry="10" fill="#F0D2A8" />
          <Circle cx="60" cy="66" r="4" fill={colors.text} />
          <Circle cx="80" cy="66" r="4" fill={colors.text} />
          <Ellipse cx="70" cy="90" rx="8" ry="5" fill="#5D4037" />
          <Path d="M112 100 C136 90, 142 64, 128 58" stroke="#C4894A" strokeWidth="10" fill="none" strokeLinecap="round" />
          <Path d="M66 126 V144" stroke="#C4894A" strokeWidth="9" strokeLinecap="round" />
          <Path d="M96 126 V144" stroke="#C4894A" strokeWidth="9" strokeLinecap="round" />
          <Path d="M62 78 Q70 84 78 78" stroke={colors.text} strokeWidth="2" fill="none" />
        </>
      );

    case 'baka':
      return (
        <>
          <Ellipse cx="92" cy="110" rx="42" ry="28" fill="#F5F0E8" />
          <Circle cx="58" cy="74" r="28" fill="#F5F0E8" />
          <Path d="M40 56 L32 34 L48 50 Z" fill="#D7CCC8" />
          <Path d="M70 52 L80 30 L62 50 Z" fill="#D7CCC8" />
          <Ellipse cx="42" cy="80" rx="7" ry="12" fill="#A1887F" />
          <Ellipse cx="72" cy="78" rx="7" ry="12" fill="#A1887F" />
          <Ellipse cx="56" cy="94" rx="18" ry="12" fill="#FFCC80" />
          <Circle cx="48" cy="70" r="4" fill={colors.text} />
          <Circle cx="66" cy="68" r="4" fill={colors.text} />
          <Ellipse cx="80" cy="104" rx="11" ry="8" fill="#5D4037" />
          <Ellipse cx="108" cy="114" rx="10" ry="8" fill="#5D4037" />
          <Path d="M110 130 V144" stroke="#8D6E63" strokeWidth="7" strokeLinecap="round" />
          <Path d="M78 132 V146" stroke="#8D6E63" strokeWidth="7" strokeLinecap="round" />
          <Path d="M128 108 C146 100, 150 84, 140 78" stroke="#A1887F" strokeWidth="8" fill="none" strokeLinecap="round" />
        </>
      );

    case 'ibon':
      return (
        <>
          <Ellipse cx="78" cy="92" rx="40" ry="28" fill="#6C9BCF" />
          <Circle cx="118" cy="78" r="20" fill="#6C9BCF" />
          <Path d="M132 78 L154 70 L134 90 Z" fill="#FF8C42" />
          <Path d="M60 88 L26 56 L52 98 Z" fill="#4BA3C7" />
          <Path d="M70 108 L58 134" stroke="#5D4037" strokeWidth="5" strokeLinecap="round" />
          <Path d="M88 110 L94 134" stroke="#5D4037" strokeWidth="5" strokeLinecap="round" />
          <Circle cx="122" cy="74" r="4" fill={colors.text} />
          <Path d="M96 58 Q112 42 128 54" stroke="#FFD93D" strokeWidth="6" fill="none" strokeLinecap="round" />
        </>
      );

    case 'isda':
      return (
        <>
          <Ellipse cx="78" cy="82" rx="44" ry="26" fill="#4FC3F7" />
          <Path d="M34 82 L12 58 L18 82 L12 106 Z" fill="#0288D1" />
          <Path d="M78 56 Q96 42 108 58" fill="#29B6F6" />
          <Circle cx="108" cy="78" r="5" fill={colors.text} />
          <Circle cx="110" cy="76" r="1.8" fill="#FFFFFF" />
          <Path d="M96 90 Q108 96 118 88" stroke="#0277BD" strokeWidth="3" fill="none" />
          <Path d="M60 70 H84 M60 82 H80 M60 94 H84" stroke="#81D4FA" strokeWidth="3" strokeLinecap="round" />
        </>
      );

    case 'araw':
      return (
        <>
          <Path d="M80 12 L80 30 M80 130 L80 148 M12 80 L30 80 M130 80 L148 80 M28 28 L42 42 M118 118 L132 132 M28 132 L42 118 M118 42 L132 28" stroke="#FF8C42" strokeWidth="10" strokeLinecap="round" />
          <Circle cx="80" cy="80" r="36" fill="#FFD93D" />
          <Circle cx="68" cy="72" r="4" fill={colors.text} />
          <Circle cx="92" cy="72" r="4" fill={colors.text} />
          <Path d="M66 90 Q80 104 94 90" stroke={colors.text} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      );

    case 'bola':
    case 'laro':
      return (
        <>
          {/* Ground shadow */}
          <Ellipse cx="80" cy="138" rx="40" ry="8" fill="rgba(47,74,42,0.16)" />
          {/* Classic red play ball with clear panel seams */}
          <Circle cx="80" cy="78" r="48" fill="#E53935" />
          <Circle cx="80" cy="78" r="48" fill="none" stroke="#B71C1C" strokeWidth="3" />
          {/* Vertical seam band */}
          <Path
            d="M80 30 C102 46, 102 110, 80 126 C58 110, 58 46, 80 30 Z"
            fill="#FFF8E7"
          />
          {/* Horizontal equator */}
          <Path
            d="M34 78 Q80 92 126 78"
            stroke="#FFF8E7"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
          />
          <Path
            d="M34 78 Q80 64 126 78"
            stroke="#FFCDD2"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          {/* Upper / lower curved panel lines */}
          <Path
            d="M42 50 Q80 66 118 50"
            stroke="#FFF8E7"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
          <Path
            d="M42 106 Q80 90 118 106"
            stroke="#FFF8E7"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
          {/* Shine so it reads as a round 3D ball */}
          <Ellipse cx="58" cy="56" rx="14" ry="10" fill="#FFCDD2" opacity={0.9} />
          <Circle cx="52" cy="50" r="5" fill="#FFFFFF" opacity={0.85} />
        </>
      );

    case 'mata':
      return (
        <>
          <Path d="M28 80 Q80 28 132 80 Q80 132 28 80 Z" fill="#FFFFFF" stroke="#3D9A4C" strokeWidth="6" />
          <Circle cx="80" cy="80" r="24" fill="#5BBF6A" />
          <Circle cx="80" cy="80" r="12" fill={colors.text} />
          <Circle cx="88" cy="72" r="5" fill="#FFFFFF" />
          <Path d="M40 50 L34 38 M56 40 L54 26 M80 36 L80 20 M104 40 L106 26 M120 50 L126 38" stroke={colors.text} strokeWidth="4" strokeLinecap="round" />
        </>
      );

    case 'buko':
      return (
        <>
          <Ellipse cx="80" cy="98" rx="40" ry="42" fill="#7CB342" />
          <Ellipse cx="80" cy="98" rx="28" ry="30" fill="#AED581" />
          <Path d="M80 56 L70 20" stroke="#5D4037" strokeWidth="5" strokeLinecap="round" />
          <Path d="M80 56 L90 18" stroke="#5D4037" strokeWidth="5" strokeLinecap="round" />
          <Path d="M64 34 Q48 24 40 40" fill="#8BC34A" />
          <Path d="M96 34 Q112 24 120 40" fill="#8BC34A" />
          <Path d="M72 28 Q80 10 88 28 Z" fill="#9CCC65" />
        </>
      );

    case 'puno':
      return (
        <>
          {/* Ground */}
          <Ellipse cx="80" cy="146" rx="52" ry="8" fill="rgba(47,74,42,0.16)" />
          <Path
            d="M36 146 Q80 136 124 146"
            stroke="#8BC34A"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            opacity={0.55}
          />
          {/* Trunk with slight taper + bark hint */}
          <Path
            d="M70 88 C68 110, 68 128, 64 146 L96 146 C92 128, 92 110, 90 88 Z"
            fill="#8D6E63"
          />
          <Path
            d="M76 96 C74 116, 74 132, 72 142"
            stroke="#6D4C41"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            opacity={0.55}
          />
          <Path
            d="M86 100 C85 118, 86 132, 88 142"
            stroke="#A1887F"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            opacity={0.7}
          />
          {/* Side branches into canopy */}
          <Path
            d="M74 100 Q52 92 44 78"
            stroke="#8D6E63"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
          />
          <Path
            d="M86 98 Q108 90 118 76"
            stroke="#8D6E63"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
          />
          {/* Leafy canopy — layered crowns so it reads as a tree */}
          <Circle cx="48" cy="70" r="26" fill="#43A047" />
          <Circle cx="112" cy="70" r="26" fill="#43A047" />
          <Circle cx="80" cy="48" r="34" fill="#4CAF50" />
          <Circle cx="62" cy="58" r="24" fill="#66BB6A" />
          <Circle cx="98" cy="58" r="24" fill="#66BB6A" />
          <Circle cx="80" cy="36" r="22" fill="#81C784" />
          {/* Leaf highlights */}
          <Ellipse cx="68" cy="40" rx="10" ry="7" fill="#A5D6A7" opacity={0.85} />
          <Ellipse cx="96" cy="48" rx="8" ry="6" fill="#C8E6C9" opacity={0.75} />
        </>
      );

    case 'ilog':
      return (
        <>
          <Rect x="8" y="28" width="144" height="104" rx="20" fill="#C8EFD0" />
          <Path d="M8 48 C40 70, 120 20, 152 48 L152 120 C120 96, 40 140, 8 112 Z" fill="#4BA3C7" />
          <Path d="M24 72 Q52 58 80 72 T136 72" stroke="#B8E4F5" strokeWidth="7" fill="none" strokeLinecap="round" />
          <Path d="M20 98 Q56 84 92 98 T148 98" stroke="#FFFFFF" strokeWidth="6" fill="none" opacity={0.75} strokeLinecap="round" />
          <Ellipse cx="34" cy="42" rx="12" ry="7" fill="#5BBF6A" />
          <Ellipse cx="128" cy="40" rx="14" ry="8" fill="#5BBF6A" />
        </>
      );

    case 'bata':
      return (
        <>
          <Circle cx="80" cy="46" r="24" fill="#FFCC80" />
          <Path d="M56 36 Q80 14 104 36" stroke="#5D4037" strokeWidth="10" fill="none" strokeLinecap="round" />
          <Circle cx="71" cy="44" r="3.2" fill={colors.text} />
          <Circle cx="89" cy="44" r="3.2" fill={colors.text} />
          <Path d="M72 54 Q80 60 88 54" stroke={colors.text} strokeWidth="2.5" fill="none" />
          <Path d="M56 78 C56 68, 104 68, 104 78 L104 118 C104 128, 56 128, 56 118 Z" fill="#5BBF6A" />
          <Path d="M56 88 L36 104" stroke="#FFCC80" strokeWidth="10" strokeLinecap="round" />
          <Path d="M104 88 L124 104" stroke="#FFCC80" strokeWidth="10" strokeLinecap="round" />
          <Path d="M68 118 L58 146" stroke="#3D9A4C" strokeWidth="12" strokeLinecap="round" />
          <Path d="M92 118 L102 146" stroke="#3D9A4C" strokeWidth="12" strokeLinecap="round" />
        </>
      );

    case 'kama':
      return (
        <>
          <Rect x="24" y="78" width="112" height="40" rx="10" fill="#6C9BCF" />
          <Rect x="30" y="58" width="70" height="28" rx="10" fill="#FFF8E7" />
          <Rect x="28" y="70" width="104" height="16" rx="6" fill="#FF8C42" />
          <Rect x="30" y="118" width="10" height="20" rx="3" fill="#8D6E63" />
          <Rect x="120" y="118" width="10" height="20" rx="3" fill="#8D6E63" />
          <Ellipse cx="48" cy="70" rx="16" ry="10" fill="#FFE0B2" />
        </>
      );

    case 'saging':
      return (
        <>
          <Path d="M50 40 C40 70, 44 120, 70 132 C78 110, 74 70, 66 48 Z" fill="#FFD93D" />
          <Path d="M66 36 C62 68, 70 118, 96 130 C104 108, 94 66, 84 42 Z" fill="#F4C430" />
          <Path d="M84 34 C86 66, 98 114, 122 124 C126 102, 112 64, 100 40 Z" fill="#FFD93D" />
          <Path d="M66 34 Q84 22 96 34" stroke="#8D6E63" strokeWidth="8" fill="none" strokeLinecap="round" />
        </>
      );

    case 'mesa':
      return (
        <>
          <Rect x="28" y="70" width="104" height="18" rx="6" fill="#A1887F" />
          <Rect x="36" y="88" width="12" height="44" rx="4" fill="#8D6E63" />
          <Rect x="112" y="88" width="12" height="44" rx="4" fill="#8D6E63" />
          <Rect x="60" y="88" width="12" height="44" rx="4" fill="#8D6E63" />
          <Rect x="88" y="88" width="12" height="44" rx="4" fill="#8D6E63" />
          <Ellipse cx="80" cy="138" rx="50" ry="6" fill="rgba(47,74,42,0.12)" />
        </>
      );

    case 'mangga':
      return (
        <>
          <Path d="M70 40 C40 60, 36 120, 78 138 C120 120, 126 58, 96 40 C90 34, 78 34, 70 40 Z" fill="#FFB300" />
          <Path d="M78 42 C70 70, 74 110, 90 126" stroke="#FF8F00" strokeWidth="8" fill="none" strokeLinecap="round" />
          <Path d="M86 34 Q104 18 118 36" fill="#7CB342" />
          <Path d="M86 36 L92 20" stroke="#5D4037" strokeWidth="4" strokeLinecap="round" />
        </>
      );

    case 'payong':
      return (
        <>
          <Path d="M28 84 Q80 20 132 84 Z" fill="#FF8C42" />
          <Path d="M28 84 Q54 68 80 84 Q106 68 132 84" fill="#FFD93D" />
          <Path d="M80 84 V138" stroke="#8D6E63" strokeWidth="6" strokeLinecap="round" />
          <Path d="M80 138 Q96 146 104 134" stroke="#8D6E63" strokeWidth="5" fill="none" strokeLinecap="round" />
          <Path d="M54 70 L54 84 M106 70 L106 84" stroke="#E06F24" strokeWidth="3" />
        </>
      );

    case 'gatas':
      return (
        <>
          <Rect x="54" y="40" width="52" height="90" rx="10" fill="#E3F2FD" stroke="#90CAF9" strokeWidth="4" />
          <Rect x="58" y="70" width="44" height="54" rx="6" fill="#FFFDE7" />
          <Ellipse cx="80" cy="70" rx="22" ry="8" fill="#FFF9C4" />
          <Rect x="62" y="34" width="36" height="12" rx="4" fill="#90CAF9" />
          <Path d="M68 86 H92 M68 100 H88" stroke="#FFE082" strokeWidth="4" strokeLinecap="round" />
        </>
      );

    case 'sapatos':
    case 'sapat':
      return (
        <>
          <Path d="M24 100 C32 70, 60 58, 92 64 C118 70, 134 82, 140 98 C142 108, 132 114, 40 114 C28 114, 22 108, 24 100 Z" fill="#FF8C42" />
          <Path d="M30 114 H136" stroke="#5D4037" strokeWidth="8" strokeLinecap="round" />
          <Path d="M56 78 C72 68, 100 68, 116 80" stroke="#FFF8E7" strokeWidth="5" fill="none" />
          <Path d="M64 74 L62 64 M80 70 L80 60 M98 72 L100 62" stroke="#FFF8E7" strokeWidth="3" strokeLinecap="round" />
          <Ellipse cx="124" cy="96" rx="14" ry="10" fill="#E06F24" />
        </>
      );

    case 'kamay':
      return (
        <>
          <Path d="M70 140 C58 110, 56 80, 68 58 C74 70, 84 74, 90 58 C96 74, 108 72, 112 56 C120 78, 124 108, 112 140 Z" fill="#FFCC80" />
          <Ellipse cx="66" cy="48" rx="10" ry="18" fill="#FFCC80" />
          <Ellipse cx="86" cy="40" rx="10" ry="20" fill="#FFCC80" />
          <Ellipse cx="106" cy="46" rx="10" ry="18" fill="#FFCC80" />
          <Ellipse cx="48" cy="70" rx="12" ry="18" fill="#FFCC80" />
        </>
      );

    case 'bulaklak':
      return (
        <>
          <Circle cx="80" cy="70" r="16" fill="#FFD93D" />
          <Circle cx="80" cy="42" r="18" fill="#FF8C42" />
          <Circle cx="108" cy="58" r="18" fill="#E07A5F" />
          <Circle cx="108" cy="88" r="18" fill="#FF8C42" />
          <Circle cx="80" cy="100" r="18" fill="#E07A5F" />
          <Circle cx="52" cy="88" r="18" fill="#FF8C42" />
          <Circle cx="52" cy="58" r="18" fill="#E07A5F" />
          <Circle cx="80" cy="70" r="12" fill="#FFF59D" />
          <Path d="M80 112 V146" stroke="#5BBF6A" strokeWidth="6" strokeLinecap="round" />
          <Path d="M80 128 Q60 118 52 130" fill="#81C784" />
        </>
      );

    case 'ulap':
      return (
        <>
          <Ellipse cx="60" cy="88" rx="34" ry="24" fill="#FFFFFF" />
          <Ellipse cx="96" cy="84" rx="38" ry="28" fill="#FFFFFF" />
          <Ellipse cx="78" cy="68" rx="30" ry="24" fill="#F5F9FF" />
          <Ellipse cx="80" cy="128" rx="40" ry="6" fill="rgba(47,74,42,0.1)" />
        </>
      );

    case 'pagong':
      return (
        <>
          <Ellipse cx="84" cy="96" rx="44" ry="28" fill="#6B8E4E" />
          <Path d="M54 88 L68 70 L84 88 L100 70 L114 88 Z" fill="#8FBC5E" />
          <Circle cx="42" cy="92" r="16" fill="#A8D08D" />
          <Circle cx="36" cy="88" r="3" fill={colors.text} />
          <Path d="M28 96 L16 100" stroke="#A8D08D" strokeWidth="5" strokeLinecap="round" />
          <Path d="M70 118 L60 138" stroke="#6B8E4E" strokeWidth="8" strokeLinecap="round" />
          <Path d="M98 118 L110 138" stroke="#6B8E4E" strokeWidth="8" strokeLinecap="round" />
          <Path d="M120 100 L140 92" stroke="#6B8E4E" strokeWidth="8" strokeLinecap="round" />
        </>
      );

    case 'palaka':
      return (
        <>
          <Ellipse cx="84" cy="100" rx="40" ry="24" fill="#7CB342" />
          <Circle cx="56" cy="78" r="22" fill="#9CCC65" />
          <Circle cx="48" cy="68" r="10" fill="#FFFFFF" />
          <Circle cx="62" cy="68" r="10" fill="#FFFFFF" />
          <Circle cx="48" cy="68" r="4" fill={colors.text} />
          <Circle cx="62" cy="68" r="4" fill={colors.text} />
          <Path d="M48 88 Q56 94 64 88" stroke={colors.text} strokeWidth="2" fill="none" />
          <Path d="M100 104 Q132 86 140 110" stroke="#558B2F" strokeWidth="10" fill="none" strokeLinecap="round" />
          <Path d="M70 118 Q56 140 44 136" stroke="#558B2F" strokeWidth="10" fill="none" strokeLinecap="round" />
        </>
      );

    case 'kabayo':
      return (
        <>
          <Ellipse cx="90" cy="108" rx="40" ry="26" fill="#A1887F" />
          <Path d="M58 90 C48 70, 52 42, 74 38 C90 36, 96 58, 90 78 Z" fill="#A1887F" />
          <Path d="M74 38 L68 22 M80 36 L84 18" stroke="#8D6E63" strokeWidth="5" strokeLinecap="round" />
          <Circle cx="82" cy="56" r="4" fill={colors.text} />
          <Path d="M90 68 L108 74" stroke="#8D6E63" strokeWidth="8" strokeLinecap="round" />
          <Path d="M70 126 V148" stroke="#8D6E63" strokeWidth="8" strokeLinecap="round" />
          <Path d="M104 124 V148" stroke="#8D6E63" strokeWidth="8" strokeLinecap="round" />
          <Path d="M122 100 C142 110, 146 130, 130 136" stroke="#6D4C41" strokeWidth="8" fill="none" strokeLinecap="round" />
          <Path d="M60 48 Q70 58 66 70" fill="#5D4037" />
        </>
      );

    case 'kalabaw':
      return (
        <>
          <Ellipse cx="92" cy="108" rx="44" ry="28" fill="#6D4C41" />
          <Circle cx="54" cy="78" r="28" fill="#6D4C41" />
          <Path d="M28 64 C18 48, 20 30, 36 40" stroke="#5D4037" strokeWidth="8" fill="none" strokeLinecap="round" />
          <Path d="M70 58 C78 40, 96 34, 100 50" stroke="#5D4037" strokeWidth="8" fill="none" strokeLinecap="round" />
          <Ellipse cx="54" cy="92" rx="16" ry="10" fill="#8D6E63" />
          <Circle cx="44" cy="74" r="4" fill="#FFD93D" />
          <Circle cx="62" cy="72" r="4" fill="#FFD93D" />
          <Path d="M74 128 V148" stroke="#5D4037" strokeWidth="8" strokeLinecap="round" />
          <Path d="M108 126 V148" stroke="#5D4037" strokeWidth="8" strokeLinecap="round" />
          <Path d="M128 108 C146 100, 148 82, 136 78" stroke="#5D4037" strokeWidth="8" fill="none" strokeLinecap="round" />
        </>
      );

    case 'tinapay':
      return (
        <>
          <Path d="M36 100 C40 60, 120 50, 128 100 C120 126, 44 130, 36 100 Z" fill="#E0A86B" />
          <Path d="M44 92 C56 70, 108 66, 120 90" stroke="#C48A4A" strokeWidth="5" fill="none" />
          <Ellipse cx="64" cy="88" rx="6" ry="4" fill="#C48A4A" />
          <Ellipse cx="86" cy="82" rx="6" ry="4" fill="#C48A4A" />
          <Ellipse cx="104" cy="90" rx="5" ry="3" fill="#C48A4A" />
        </>
      );

    case 'sorbetes':
      return (
        <>
          <Path d="M64 88 L80 148 L96 88 Z" fill="#E0A86B" />
          <Path d="M68 100 H92 M72 116 H88 M76 132 H84" stroke="#C48A4A" strokeWidth="3" />
          <Circle cx="80" cy="70" r="28" fill="#F48FB1" />
          <Circle cx="68" cy="58" r="14" fill="#81D4FA" />
          <Circle cx="94" cy="58" r="14" fill="#FFE082" />
        </>
      );

    case 'kutsara':
      return (
        <>
          <Ellipse cx="56" cy="58" rx="26" ry="34" fill="#B0BEC5" />
          <Ellipse cx="56" cy="58" rx="16" ry="22" fill="#ECEFF1" />
          <Path d="M70 80 L118 140" stroke="#90A4AE" strokeWidth="14" strokeLinecap="round" />
          <Path d="M74 84 L114 134" stroke="#CFD8DC" strokeWidth="6" strokeLinecap="round" />
        </>
      );

    case 'laruan':
      return (
        <>
          <Rect x="30" y="96" width="40" height="40" rx="6" fill="#FF8C42" />
          <Rect x="60" y="66" width="40" height="40" rx="6" fill="#5BBF6A" />
          <Rect x="90" y="96" width="40" height="40" rx="6" fill="#6C9BCF" />
          <Rect x="48" y="40" width="36" height="36" rx="6" fill="#FFD93D" />
        </>
      );

    case 'elepante':
      return (
        <>
          <Ellipse cx="88" cy="108" rx="42" ry="30" fill="#B0BEC5" />
          <Circle cx="64" cy="78" r="30" fill="#B0BEC5" />
          <Path d="M54 96 C48 120, 44 140, 56 148" stroke="#90A4AE" strokeWidth="14" fill="none" strokeLinecap="round" />
          <Path d="M42 60 L28 40 M78 56 L90 36" stroke="#90A4AE" strokeWidth="8" strokeLinecap="round" />
          <Circle cx="54" cy="74" r="4" fill={colors.text} />
          <Circle cx="72" cy="72" r="4" fill={colors.text} />
          <Path d="M74 128 V148" stroke="#78909C" strokeWidth="10" strokeLinecap="round" />
          <Path d="M106 126 V148" stroke="#78909C" strokeWidth="10" strokeLinecap="round" />
        </>
      );

    case 'paruparo':
      return (
        <>
          <Path d="M80 80 C40 40, 20 90, 70 100" fill="#FF8C42" />
          <Path d="M80 80 C120 40, 140 90, 90 100" fill="#6C9BCF" />
          <Path d="M80 90 C50 110, 40 140, 74 120" fill="#FFD93D" />
          <Path d="M80 90 C110 110, 120 140, 86 120" fill="#E07A5F" />
          <Ellipse cx="80" cy="96" rx="6" ry="22" fill="#5D4037" />
          <Path d="M80 74 L72 58 M80 74 L88 58" stroke="#5D4037" strokeWidth="3" strokeLinecap="round" />
        </>
      );

    case 'eroplano':
      return (
        <>
          <Ellipse cx="84" cy="84" rx="54" ry="16" fill="#90CAF9" />
          <Path d="M70 84 L30 50 L42 84 Z" fill="#64B5F6" />
          <Path d="M70 84 L30 118 L42 84 Z" fill="#64B5F6" />
          <Path d="M120 78 L148 68 L130 84 L148 100 L120 90 Z" fill="#42A5F5" />
          <Circle cx="54" cy="84" r="5" fill="#E3F2FD" />
          <Circle cx="70" cy="84" r="5" fill="#E3F2FD" />
          <Circle cx="86" cy="84" r="5" fill="#E3F2FD" />
          <Path d="M40 84 L20 78 L20 90 Z" fill="#1E88E5" />
        </>
      );

    case 'kalabasa':
      return (
        <>
          <Ellipse cx="80" cy="92" rx="46" ry="40" fill="#FF8C42" />
          <Path d="M50 92 Q80 70 110 92" stroke="#E06F24" strokeWidth="5" fill="none" />
          <Path d="M46 108 Q80 88 114 108" stroke="#E06F24" strokeWidth="5" fill="none" />
          <Path d="M80 52 L80 30" stroke="#5D4037" strokeWidth="6" strokeLinecap="round" />
          <Path d="M80 36 Q96 24 104 40" fill="#7CB342" />
        </>
      );

    case 'pinya':
      return (
        <>
          <Path d="M56 60 C48 90, 56 130, 80 140 C104 130, 112 90, 104 60 C96 48, 64 48, 56 60 Z" fill="#FFB300" />
          <Path d="M60 80 L72 70 L84 82 L96 70 L108 84" stroke="#F57F17" strokeWidth="3" fill="none" />
          <Path d="M64 104 L78 94 L92 106 L104 96" stroke="#F57F17" strokeWidth="3" fill="none" />
          <Path d="M70 48 L62 24 L80 40 L98 22 L90 48 Z" fill="#7CB342" />
        </>
      );

    case 'pakwan':
      return (
        <>
          <Path d="M28 100 C40 40, 120 40, 132 100 C110 140, 50 140, 28 100 Z" fill="#43A047" />
          <Path d="M40 100 C52 60, 108 60, 120 100 C104 128, 56 128, 40 100 Z" fill="#E53935" />
          <Path d="M52 96 C62 78, 98 78, 108 96" fill="#FFF8E7" />
          <Circle cx="70" cy="100" r="3" fill="#5D4037" />
          <Circle cx="86" cy="104" r="3" fill="#5D4037" />
          <Circle cx="78" cy="90" r="2.5" fill="#5D4037" />
        </>
      );

    case 'bintana':
      return (
        <>
          <Rect x="34" y="28" width="92" height="104" rx="8" fill="#8D6E63" />
          <Rect x="42" y="36" width="34" height="40" rx="4" fill="#81D4FA" />
          <Rect x="84" y="36" width="34" height="40" rx="4" fill="#81D4FA" />
          <Rect x="42" y="84" width="34" height="40" rx="4" fill="#81D4FA" />
          <Rect x="84" y="84" width="34" height="40" rx="4" fill="#81D4FA" />
          <Rect x="76" y="36" width="8" height="88" fill="#A1887F" />
          <Rect x="42" y="76" width="76" height="8" fill="#A1887F" />
        </>
      );

    case 'kuliglig':
      return (
        <>
          <Ellipse cx="86" cy="96" rx="36" ry="20" fill="#9CCC65" />
          <Circle cx="54" cy="88" r="16" fill="#AED581" />
          <Circle cx="48" cy="82" r="3" fill={colors.text} />
          <Path d="M100 90 Q138 60 146 88" stroke="#7CB342" strokeWidth="6" fill="none" strokeLinecap="round" />
          <Path d="M70 110 Q50 140 34 132" stroke="#558B2F" strokeWidth="5" fill="none" />
          <Path d="M92 112 Q110 142 126 130" stroke="#558B2F" strokeWidth="5" fill="none" />
          <Path d="M42 74 L34 58 M58 72 L62 56" stroke="#5D4037" strokeWidth="3" strokeLinecap="round" />
        </>
      );

    case 'alitaptap':
      return (
        <>
          <Ellipse cx="80" cy="88" rx="18" ry="28" fill="#FFD93D" opacity={0.95} />
          <Circle cx="80" cy="88" r="34" fill="#FFF59D" opacity={0.35} />
          <Path d="M62 70 C40 50, 36 90, 60 88" fill="#81C784" opacity={0.85} />
          <Path d="M98 70 C120 50, 124 90, 100 88" fill="#81C784" opacity={0.85} />
          <Circle cx="74" cy="78" r="3" fill={colors.text} />
          <Circle cx="86" cy="78" r="3" fill={colors.text} />
          <Path d="M80 60 L72 44 M80 60 L88 44" stroke="#5D4037" strokeWidth="2.5" strokeLinecap="round" />
        </>
      );

    case 'kalendaryo':
      return (
        <>
          <Rect x="34" y="36" width="92" height="100" rx="10" fill="#FFF8E7" stroke="#A1887F" strokeWidth="4" />
          <Rect x="34" y="36" width="92" height="28" rx="10" fill="#E07A5F" />
          <Path d="M56 28 V48 M104 28 V48" stroke="#5D4037" strokeWidth="6" strokeLinecap="round" />
          <Path d="M50 84 H70 M78 84 H98 M50 104 H70 M78 104 H98 M50 124 H70" stroke="#BCAAA4" strokeWidth="6" strokeLinecap="round" />
          <Rect x="78" y="96" width="20" height="16" rx="3" fill="#5BBF6A" />
        </>
      );

    case 'telepono':
      return (
        <>
          <Rect x="52" y="24" width="56" height="112" rx="14" fill="#455A64" />
          <Rect x="58" y="36" width="44" height="72" rx="6" fill="#81D4FA" />
          <Circle cx="80" cy="122" r="6" fill="#90A4AE" />
          <Rect x="70" y="28" width="20" height="4" rx="2" fill="#78909C" />
        </>
      );

    case 'bisikleta':
      return (
        <>
          <Circle cx="46" cy="112" r="24" stroke="#5D4037" strokeWidth="6" fill="none" />
          <Circle cx="118" cy="112" r="24" stroke="#5D4037" strokeWidth="6" fill="none" />
          <Path d="M46 112 L80 70 L118 112 L80 100 Z" stroke="#E07A5F" strokeWidth="6" fill="none" strokeLinejoin="round" />
          <Path d="M80 70 L80 56 L98 50" stroke="#5D4037" strokeWidth="5" strokeLinecap="round" fill="none" />
          <Path d="M46 112 L64 112" stroke="#5D4037" strokeWidth="5" />
          <Circle cx="80" cy="100" r="6" fill="#FFD93D" />
        </>
      );

    case 'kamatis':
      return (
        <>
          <Circle cx="80" cy="92" r="40" fill="#E53935" />
          <Ellipse cx="66" cy="78" rx="10" ry="8" fill="#EF5350" />
          <Path d="M80 52 Q70 34 58 44" fill="#7CB342" />
          <Path d="M80 52 Q90 32 104 44" fill="#7CB342" />
          <Path d="M80 52 L80 40" stroke="#5D4037" strokeWidth="4" strokeLinecap="round" />
        </>
      );

    case 'talong':
      return (
        <>
          <Path d="M70 40 C40 70, 42 130, 80 142 C118 130, 120 70, 90 40 C84 32, 76 32, 70 40 Z" fill="#6A1B9A" />
          <Ellipse cx="64" cy="80" rx="10" ry="16" fill="#8E24AA" opacity={0.7} />
          <Path d="M78 36 Q88 18 102 30" fill="#7CB342" />
          <Path d="M80 38 L86 22" stroke="#5D4037" strokeWidth="4" strokeLinecap="round" />
        </>
      );

    case 'salamin':
      return (
        <>
          <Ellipse cx="80" cy="84" rx="40" ry="52" stroke="#A1887F" strokeWidth="10" fill="#BBDEFB" />
          <Ellipse cx="80" cy="84" rx="30" ry="42" fill="#E3F2FD" />
          <Path d="M64 60 Q90 54 98 78" stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinecap="round" opacity={0.8} />
          <Rect x="70" y="136" width="20" height="12" rx="3" fill="#8D6E63" />
        </>
      );

    case 'baba':
      return (
        <>
          <Path d="M48 36 C78 20, 118 34, 122 70 C124 96, 108 122, 80 132 C58 124, 46 104, 44 84 C42 64, 40 48, 48 36 Z" fill="#FFCC80" />
          <Circle cx="92" cy="68" r="5" fill={colors.text} />
          <Path d="M78 82 Q88 88 98 84" stroke={colors.text} strokeWidth="3" fill="none" />
          <Ellipse cx="86" cy="118" rx="16" ry="10" fill="#FFAB91" />
        </>
      );

    default:
      return (
        <>
          <Rect x="28" y="36" width="104" height="88" rx="24" fill="#FFF3B0" />
          <Circle cx="80" cy="80" r="28" fill="#FF8C42" opacity={0.85} />
          <Path d="M66 80 H94 M80 66 V94" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
        </>
      );
  }
}
