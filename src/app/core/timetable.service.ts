import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Course {
  courseId: string;
  day: string;
  time: string;
}

export interface Timetable {
  id?: string;
  studentId: string;
  semester: string;
  courses: Course[];
}

@Injectable({ providedIn: 'root' })
export class TimetableService {
  private apiUrl = 'http://localhost:8090/timetables';

  constructor(private http: HttpClient) {}

  /** ✅ Get all timetables */
  getAllTimetables(): Observable<Timetable[]> {
    return this.http.get<Timetable[]>(this.apiUrl);
  }

  /** ✅ Create timetable manually */
  createTimetable(timetable: Timetable): Observable<Timetable> {
    return this.http.post<Timetable>(this.apiUrl, timetable);
  }

  /** ✅ Auto-generate timetable */
  generateTimetable(studentId: string, semester: string): Observable<Timetable> {
    return this.http.post<Timetable>(`${this.apiUrl}/generate/${studentId}/${semester}`, {});
  }

  /** ✅ Get timetables by student */
  getByStudent(studentId: string): Observable<Timetable[]> {
    return this.http.get<Timetable[]>(`${this.apiUrl}/student/${studentId}`);
  }

  /** ✅ Get timetables by semester */
  getBySemester(semester: string): Observable<Timetable[]> {
    return this.http.get<Timetable[]>(`${this.apiUrl}/semester/${semester}`);
  }
}
