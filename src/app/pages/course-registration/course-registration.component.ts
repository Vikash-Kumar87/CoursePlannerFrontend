import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseService, Course } from '../../core/course.service';

@Component({
  selector: 'app-course-registration',
  standalone: true,
  imports: [CommonModule, FormsModule],   // ✅ Fix ngIf, ngFor, ngModel
  templateUrl: './course-registration.component.html',
  styleUrls: ['./course-registration.component.css']
})
export class CourseRegistrationComponent implements OnInit {
  courses: Course[] = [];
  newCourse: Course = { code: '', name: '', credits: 0, faculty: '' };
  editingCourse: Course | null = null;   // ✅ for update feature
  message = '';

  constructor(private courseService: CourseService) {}

  ngOnInit() {
    this.loadCourses();
  }

  // ✅ Load all courses
  loadCourses() {
    this.courseService.getAllCourses().subscribe({
      next: (data) => this.courses = data,
      error: () => this.message = "⚠ Failed to load courses."
    });
  }

  // ✅ Add new course
  addCourse() {
    this.courseService.createCourse(this.newCourse).subscribe({
      next: (course) => {
        this.courses.push(course);
        this.message = "✅ Course created successfully!";
        this.newCourse = { code: '', name: '', credits: 0, faculty: '' };
      },
      error: () => this.message = "⚠ Failed to create course."
    });
  }

  // ✅ Edit course
  editCourse(course: Course) {
    this.editingCourse = { ...course };  // copy course for editing
  }

  // ✅ Save update
  updateCourse() {
    if (!this.editingCourse?.id) return;

    this.courseService.updateCourse(this.editingCourse.id, this.editingCourse).subscribe({
      next: (updated) => {
        const index = this.courses.findIndex(c => c.id === updated.id);
        if (index > -1) this.courses[index] = updated;
        this.message = "✅ Course updated!";
        this.editingCourse = null;
      },
      error: () => this.message = "⚠ Failed to update course."
    });
  }

  // ✅ Cancel edit
  cancelEdit() {
    this.editingCourse = null;
  }

  // ✅ Delete course
  deleteCourse(id: string) {
    this.courseService.deleteCourse(id).subscribe({
      next: () => {
        this.courses = this.courses.filter(c => c.id !== id);
        this.message = "🗑 Course deleted!";
      },
      error: () => this.message = "⚠ Failed to delete course."
    });
  }
}
