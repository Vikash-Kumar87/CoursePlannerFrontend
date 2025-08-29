import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Course {
  id?: string;
  code: string;
  name: string;
  credits: number;
  prerequisites?: string[];
  faculty?: string;
}

@Injectable({ providedIn: 'root' })
export class CourseService {
  // Spring Boot backend URL
  private apiUrl = "http://localhost:8090/courses";

  constructor(private http: HttpClient) {}

  // ✅ Get all courses
  getAllCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.apiUrl);
  }

  // ✅ Get single course by ID
  getCourseById(id: string): Observable<Course> {
    return this.http.get<Course>(`${this.apiUrl}/${id}`);
  }

  // ✅ Create new course
  createCourse(course: Course): Observable<Course> {
    return this.http.post<Course>(this.apiUrl, course);
  }

  // ✅ Update course
  updateCourse(id: string, course: Course): Observable<Course> {
    return this.http.put<Course>(`${this.apiUrl}/${id}`, course);
  }

  // ✅ Delete course
  deleteCourse(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' });
  }
}
