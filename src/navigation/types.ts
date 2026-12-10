// Las pantallas del Stack y lo que recibe cada una.
// Detalle y vídeo reciben solo el id del drill: así la web puede tener direcciones
// propias (/drill/<id>) que se pueden recargar, compartir y usar con el botón Atrás.
export type RootStackParamList = {
  Home: undefined;
  Detail: { id: string };
  Player: { id: string };
};
