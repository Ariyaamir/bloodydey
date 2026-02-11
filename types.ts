
export type Language = 'fa' | 'en';

export enum AppPhase {
  INTRO = 'INTRO',
  MEMORIAL = 'MEMORIAL',
  STATS = 'STATS',
  CONTACT = 'CONTACT'
}

export interface Victim {
  id: string;
  name: string;      // English Name
  nameFa: string;    // Persian Name (First + Last)
  fatherName: string | null; // Father's Name might be missing
  nationalId: string | null; // ID might be missing
  age?: number;       // Optional/Missing
  city?: string;      // Optional/Missing
  date?: string;      // Optional/Missing
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
  text?: string;
  subtext?: string;
  type: 'snow' | 'blood' | 'text';
}

export interface GuestMessage {
  id: string;
  senderName: string;
  message: string;
  date: string;
  approved: boolean;
}
