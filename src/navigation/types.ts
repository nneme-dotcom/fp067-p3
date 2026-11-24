// Las pantallas del Stack y lo que recibe cada una.
import { Drill } from '../models/drill';

export type RootStackParamList = {
  Home: undefined;
  Detail: { drill: Drill };
  Player: { drill: Drill };
};
