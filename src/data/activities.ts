import { colors } from '@/constants/colors';
import type { ActivityDefinition } from '@/types/learning';

export const activities: ActivityDefinition[] = [
  {
    id: 'syllables',
    title: 'Kilalanin ang Pantig',
    description: 'Tukuyin ang tamang pantig',
    accentColor: colors.primary,
    iconKey: 'syllables',
    status: 'unlocked',
    order: 1,
  },
  {
    id: 'build-word',
    title: 'Buoin ang Salita',
    description: 'Ayusin ang mga pantig',
    accentColor: colors.secondary,
    iconKey: 'build-word',
    status: 'unlocked',
    order: 2,
  },
  {
    id: 'guess-word',
    title: 'Hulaan ang Salita',
    description: '3 antas · 5 tanong bawat laro',
    accentColor: colors.accent,
    iconKey: 'guess-word',
    status: 'unlocked',
    order: 3,
  },
  {
    id: 'find-picture',
    title: 'Hanapin ang Larawan',
    description: 'Piliin ang tamang larawan',
    accentColor: '#6C9BCF',
    iconKey: 'find-picture',
    status: 'unlocked',
    order: 4,
  },
  {
    id: 'sentences',
    title: 'Basahin ang Pangungusap',
    description: 'Basahin ang maiikling pangungusap',
    accentColor: '#9B7EBD',
    iconKey: 'sentences',
    status: 'unlocked',
    order: 5,
  },
  {
    id: 'stories',
    title: 'Maikling Kuwento',
    description: 'Basahin ang kuwento ni Bibo',
    accentColor: '#E07A5F',
    iconKey: 'stories',
    status: 'unlocked',
    order: 6,
  },
];

export function getActivityById(id: string): ActivityDefinition | undefined {
  return activities.find((activity) => activity.id === id);
}
