import { useState, useEffect } from 'react';
import { useUIStore } from '../store/uiStore';
import { useGameStore } from '../store/gameStore';
import { ItemType } from '../game/Inventory';
import { Game } from '../game/Game';

export function LoadoutUI({ game, isMobile }: { game: Game | null, isMobile?: boolean }) {
  const setIsOpen = useUIStore(state => state.setLoadoutOpen);
  
  useEffect(() => {
    setIsOpen(false);
  }, [setIsOpen]);

  return null;
}
