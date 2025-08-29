import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Recommendation {
  id?: string;
  studentId: string;
  courseId: string;
  message: string;
  shortMessage: string;
  reason: string;
  status: string;
  timestamp: string | number | Date;
}

@Injectable({
  providedIn: 'root'
})
export class RecommendationService {
  private apiUrl = 'http://localhost:8090/recommendations';

  constructor(private http: HttpClient) {}

  // Get all recommendations
  getAll(): Observable<Recommendation[]> {
    return this.http.get<Recommendation[]>(this.apiUrl);
  }

  // Get recommendations by student ID
  getByStudent(studentId: string): Observable<Recommendation[]> {
    return this.http.get<Recommendation[]>(`${this.apiUrl}/student/${studentId}`);
  }

  // Create a new recommendation (optional, if you have a POST endpoint)
  create(rec: Recommendation): Observable<Recommendation> {
    return this.http.post<Recommendation>(this.apiUrl, rec);
  }

  // AI auto-generate recommendation
  autoGenerate(studentId: string): Observable<Recommendation> {
    return this.http.post<Recommendation>(`${this.apiUrl}/auto/${studentId}`, {});
  }

  // Mark recommendation as seen
  markSeen(id: string): Observable<Recommendation> {
    return this.http.patch<Recommendation>(`${this.apiUrl}/seen/${id}`, {});
  }

  // Delete recommendation
  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
