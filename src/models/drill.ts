// Los datos de un drill, igual que en el P2.
// Los campos con `?` son opcionales.
export interface Drill {
  /** Lo pone Firestore al crear el documento. */
  id: string;
  name: string;
  objective: string;
  /** En Firestore se guarda como texto ("12"). */
  players: number | string;
  space: 'Full court' | 'Half court';
  description: string;
  group?: 'Pepper' | 'Ball control';
  fixedRoles?: string;
  rotating?: string;
  /** Cada línea es un paso. */
  sequence?: string;
  rotation?: string;
  progressions?: string;
  /** Enlace a la animación 3D. */
  animationUrl?: string;
  /** URL absoluta de la imagen (captura de la animación). */
  image?: string;
  /** URL del vídeo (MP4). */
  video?: string;
}
