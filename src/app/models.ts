export interface Course {
  id: string;
  code: string;
  title: string;
  credits: number;
  elective?: boolean;
  prerequisites?: string[];
}

export interface TimetableEntry {
  day: string; // Mon..Fri
  start: string; // '09:00'
  end: string;   // '10:00'
  courseCode: string;
  room?: string;
}
