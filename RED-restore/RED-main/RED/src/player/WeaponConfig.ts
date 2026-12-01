import crystalStaffPath from '../../crystal-staff.glb?url';
import type { CharacterClass, Race } from '../core/types';

export type WeaponCategory = 'greatsword' | 'sword' | 'dagger' | 'staff';

export interface WeaponAssetConfig {
  id: string;
  displayName: string;
  path: string;
  previewImage: string;
  category: WeaponCategory;
  compatibleClasses: readonly CharacterClass[];
  description: string;
  damageMultiplier: number;
  attackSpeed: number;
  reach: number;
  animationStyle: 'sword' | 'greatsword' | 'dagger' | 'staff';
  attachment: {
    socketName: 'WeaponSocket' | 'ElfWeaponSocket' | 'hand_R';
    gripEnd: 'min-z' | 'max-z' | 'min-y';
    lengthAxis: 'y' | 'z';
    weaponRotationX: number;
    gripOffset: number;
    targetHeight: number;
    firstPersonScale: number;
  };
  specialAbility?: 'eruption';
}

export interface CharacterClassConfig {
  id: CharacterClass;
  name: string;
  subtitle: string;
  heritage: Race;
  description: string;
  available: boolean;
  unavailableReason?: string;
}

export const CHARACTER_CLASSES: readonly CharacterClassConfig[] = [
  {
    id: 'knight',
    name: 'Knight / Warrior',
    subtitle: 'STEEL · STRENGTH',
    heritage: 'Human',
    description: 'Armored front-line combatant; the existing Knight rig supports sword combos, blocks, and dodges.',
    available: true,
  },
  {
    id: 'mage',
    name: 'Elf Mage',
    subtitle: 'ARCANE · FOCUS',
    heritage: 'Elf',
    description: 'The existing Elf Mage can channel the Crystal Staff and its implemented arcane bolt.',
    available: true,
  },
  {
    id: 'ranger',
    name: 'Archer / Ranger',
    subtitle: 'BOW · PRECISION',
    heritage: 'Beastkin',
    description: 'A bow asset exists, but ranged combat, a compatible rig, and arrow behavior are not integrated.',
    available: false,
    unavailableReason: 'Ranged combat and a compatible character rig are not implemented.',
  },
  {
    id: 'assassin',
    name: 'Assassin',
    subtitle: 'DAGGERS · AGILITY',
    heritage: 'Beastkin',
    description: 'A dagger model exists, but the game has no verified fast dual-dagger combat style or assassin rig.',
    available: false,
    unavailableReason: 'Assassin-specific animations and dual-weapon combat are not implemented.',
  },
  {
    id: 'paladin',
    name: 'Paladin',
    subtitle: 'OATH · DEFENSE',
    heritage: 'Human',
    description: 'One-handed sword combat exists, but a shield attachment and paladin character presentation do not.',
    available: false,
    unavailableReason: 'A working shield attachment and paladin-compatible character rig are not integrated.',
  },
];

export const EQUIPPABLE_WEAPONS: Readonly<Record<string, WeaponAssetConfig>> = {
  Broadsword: {
    id: 'broadsword',
    displayName: 'Broadsword',
    path: 'assets/weapons/medieval-pack-1/broadsword.glb',
    previewImage: 'assets/weapons/thumbnails/broadsword.png',
    category: 'sword',
    compatibleClasses: ['knight'],
    description: 'A balanced steel blade suited to the Knight sword set.',
    damageMultiplier: 1.15,
    attackSpeed: 1,
    reach: 1.05,
    animationStyle: 'sword',
    attachment: {
      socketName: 'hand_R',
      targetHeight: 0.95,
      gripEnd: 'max-z',
      lengthAxis: 'z',
      weaponRotationX: Math.PI / 2,
      gripOffset: 0.152,
      firstPersonScale: 1,
    },
  },
  'Ornate Sword': {
    id: 'ornate-sword',
    displayName: 'Ornate Sword',
    path: 'assets/weapons/medieval-pack-1/ornate-sword.glb',
    previewImage: 'assets/weapons/thumbnails/ornate-sword.png',
    category: 'sword',
    compatibleClasses: ['knight'],
    description: 'An engraved one-handed blade using the existing sword attack set.',
    damageMultiplier: 1.28,
    attackSpeed: 0.92,
    reach: 1.12,
    animationStyle: 'sword',
    attachment: {
      socketName: 'hand_R',
      targetHeight: 1.05,
      gripEnd: 'max-z',
      lengthAxis: 'z',
      weaponRotationX: Math.PI / 2,
      gripOffset: 0.168,
      firstPersonScale: 1,
    },
  },
  Dagger: {
    id: 'dagger',
    displayName: 'Dagger',
    path: 'assets/weapons/medieval-pack-1/dagger.glb',
    previewImage: 'assets/weapons/thumbnails/dagger.png',
    category: 'dagger',
    compatibleClasses: ['knight'],
    description: 'A short blade. The shared Knight sword animations are used; no dual-dagger style is claimed.',
    damageMultiplier: 0.9,
    attackSpeed: 1,
    reach: 0.72,
    animationStyle: 'dagger',
    attachment: {
      socketName: 'hand_R',
      targetHeight: 0.68,
      gripEnd: 'min-z',
      lengthAxis: 'z',
      weaponRotationX: -Math.PI / 2,
      gripOffset: 0.109,
      firstPersonScale: 1,
    },
  },
  'Crystal Staff': {
    id: 'crystal-staff',
    displayName: 'Crystal Staff',
    path: crystalStaffPath,
    previewImage: 'assets/weapons/thumbnails/crystal-staff.png',
    category: 'staff',
    compatibleClasses: ['mage'],
    description: 'The Elf Mage focus; enables the implemented arcane bolt.',
    damageMultiplier: 1.1,
    attackSpeed: 1,
    reach: 1.18,
    animationStyle: 'staff',
    attachment: {
      socketName: 'ElfWeaponSocket',
      targetHeight: 1.18,
      gripEnd: 'min-y',
      lengthAxis: 'y',
      weaponRotationX: 0,
      gripOffset: 0,
      firstPersonScale: 0.45,
    },
  },
  'Absolute Shadow Sword': {
    id: 'absolute-shadow-sword',
    displayName: 'Absolute Shadow Sword',
    path: 'assets/weapons/dark-fantasy/absolute-shadow-sword.glb',
    previewImage: 'assets/weapons/thumbnails/absolute-shadow-sword.png',
    category: 'sword',
    compatibleClasses: ['knight'],
    description: 'A slender one-handed sword from the CC0 Dark Fantasy Boss Weapons pack.',
    damageMultiplier: 1.08,
    attackSpeed: 0.96,
    reach: 1.1,
    animationStyle: 'sword',
    attachment: {
      socketName: 'hand_R',
      targetHeight: 1.12,
      gripEnd: 'min-z',
      lengthAxis: 'z',
      weaponRotationX: -Math.PI / 2,
      gripOffset: 0.18,
      firstPersonScale: 0.92,
    },
  },
  'Buster Sword': {
    id: 'buster-sword',
    displayName: 'Buster Sword',
    path: 'assets/weapons/dark-fantasy/colossal-rusted-greatsword.glb',
    previewImage: 'assets/weapons/thumbnails/buster-colossal-rusted.png',
    category: 'greatsword',
    compatibleClasses: ['knight'],
    description: 'Colossal Rusted Greatsword, scaled as the Knight signature Buster Sword. Uses the existing sword clips.',
    damageMultiplier: 1,
    attackSpeed: 0.8,
    reach: 1.3,
    animationStyle: 'greatsword',
    attachment: {
      socketName: 'hand_R',
      targetHeight: 1.8,
      gripEnd: 'min-z',
      lengthAxis: 'z',
      weaponRotationX: -Math.PI / 2,
      gripOffset: 0.22,
      firstPersonScale: 0.58,
    },
    specialAbility: 'eruption',
  },
};

export const WEAPON_BY_ID: Readonly<Record<string, WeaponAssetConfig>> = Object.fromEntries(
  Object.values(EQUIPPABLE_WEAPONS).map((weapon) => [weapon.id, weapon]),
);

export function getWeaponAssetConfig(item: string): WeaponAssetConfig | null {
  return Object.prototype.hasOwnProperty.call(EQUIPPABLE_WEAPONS, item)
    ? EQUIPPABLE_WEAPONS[item]
    : null;
}

export function getPlayableWeapons(characterClass: CharacterClass, race: Race): WeaponAssetConfig[] {
  const classConfig = CHARACTER_CLASSES.find((candidate) => candidate.id === characterClass);
  if (!classConfig?.available) return [];
  if (characterClass === 'mage' && race !== 'Elf') return [];
  return Object.values(EQUIPPABLE_WEAPONS)
    .filter((weapon) => weapon.compatibleClasses.includes(characterClass));
}

export function isSupportedCharacterClass(characterClass: CharacterClass, race: Race): boolean {
  const classConfig = CHARACTER_CLASSES.find((candidate) => candidate.id === characterClass);
  return Boolean(classConfig?.available && (characterClass !== 'mage' || race === 'Elf'));
}

export function getDefaultWeapon(characterClass: CharacterClass, race: Race): string {
  if (characterClass === 'mage' && race === 'Elf') return 'Crystal Staff';
  if (characterClass === 'knight') return race === 'Human' ? 'Broadsword' : 'Worn sword';
  return '';
}

export function getWeaponDamageMultiplier(
  equipment: readonly string[],
  busterKills = 0,
): number {
  const equippedWeapon = equipment
    .map(getWeaponAssetConfig)
    .find((weapon) => weapon !== null);
  if (!equippedWeapon) return 1;
  const busterStacks = equippedWeapon.specialAbility === 'eruption'
    ? Math.max(0, Math.min(10, Math.floor(busterKills)))
    : 0;
  return equippedWeapon.damageMultiplier * (1 + busterStacks * 0.05);
}

export function getWeaponAttackSpeed(equipment: readonly string[]): number {
  const equippedWeapon = equipment.map(getWeaponAssetConfig).find((weapon) => weapon !== null);
  return equippedWeapon?.attackSpeed ?? 1;
}

export function getWeaponReachMultiplier(equipment: readonly string[]): number {
  const equippedWeapon = equipment.map(getWeaponAssetConfig).find((weapon) => weapon !== null);
  return equippedWeapon?.reach ?? 1;
}

export function getBusterDamageBonusPercent(kills: number): number {
  return Math.max(0, Math.min(10, Math.floor(kills))) * 5;
}
