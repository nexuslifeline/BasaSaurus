import type { DinosaurDefinition } from '@/types/learning';

export const dinosaurs: DinosaurDefinition[] = [
  {
    id: 'trex',
    name: 'Tiko',
    personality: 'Masaya at matapang',
    starsRequired: 0,
    color: '#5BBF6A',
  },
  {
    id: 'triceratops',
    name: 'Trixie',
    personality: 'Mabait at matulungin',
    starsRequired: 3,
    color: '#FF8C42',
  },
  {
    id: 'stegosaurus',
    name: 'Stego',
    personality: 'Tahimik pero matalino',
    starsRequired: 6,
    color: '#6C9BCF',
  },
  {
    id: 'brachiosaurus',
    name: 'Brachy',
    personality: 'Malambing at mapagbigay',
    starsRequired: 10,
    color: '#9B7EBD',
  },
  {
    id: 'pterodactyl',
    name: 'Ptero',
    personality: 'Masigla at mapaglaro',
    starsRequired: 15,
    color: '#E07A5F',
  },
];

export function getUnlockableDinosaurs(totalStars: number): string[] {
  return dinosaurs
    .filter((dino) => totalStars >= dino.starsRequired)
    .map((dino) => dino.id);
}
