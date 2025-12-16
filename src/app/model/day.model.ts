export type WeekDayName =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export interface DayInterface {
  id: number;
  name: WeekDayName;
  active: boolean; 
}
