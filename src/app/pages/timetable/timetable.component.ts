import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TimetableService, Timetable } from '../../core/timetable.service';

@Component({
  selector: 'app-timetable',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './timetable.component.html',
  styleUrls: ['./timetable.component.css']
})
export class TimetableComponent {
  timetables: Timetable[] = [];
  message = '';

  // For auto-generate
  studentId = '';
  semester = '';

  // For manual creation
  manualStudentId = '';
  manualSemester = '';
  manualCourses: { courseCode: string; day: string; time: string }[] = [
    { courseCode: '', day: '', time: '' }
  ];

  // For search
  searchStudentId = '';
  searchSemester = '';

  constructor(private timetableService: TimetableService) {}

  /** ✅ Load all timetables */
  loadAll() {
    this.timetableService.getAllTimetables().subscribe({
      next: (data) => {
        this.timetables = data;
        this.message = '✅ All timetables loaded.';
      },
      error: () => this.message = '❌ Failed to load timetables.'
    });
  }

  /** ✅ Add a new course row */
  addCourse() {
    this.manualCourses.push({ courseCode: '', day: '', time: '' });
  }

  /** ✅ Remove a course row */
  removeCourse(index: number) {
    this.manualCourses.splice(index, 1);
  }

  /** ✅ Create timetable manually */
  createManual() {
    if (!this.manualStudentId || !this.manualSemester || this.manualCourses.length === 0) {
      this.message = '⚠ Please fill all fields.';
      return;
    }

    const timetable: Timetable = {
      studentId: this.manualStudentId,
      semester: this.manualSemester,
      courses: this.manualCourses.map(c => ({
        courseId: c.courseCode,
        day: c.day,
        time: c.time
      }))
    };

    this.timetableService.createTimetable(timetable).subscribe({
      next: (tt) => {
        this.timetables.push(tt);
        this.message = '✅ Timetable created successfully!';
        this.manualStudentId = '';
        this.manualSemester = '';
        this.manualCourses = [{ courseCode: '', day: '', time: '' }];
      },
      error: () => this.message = '❌ Failed to create timetable.'
    });
  }

  /** ✅ Auto-generate timetable */
  generate() {
    if (!this.studentId || !this.semester) {
      this.message = '⚠ Please enter student ID and semester.';
      return;
    }

    this.timetableService.generateTimetable(this.studentId, this.semester).subscribe({
      next: (tt) => {
        this.timetables.push(tt);
        this.message = '✅ Timetable generated successfully!';
      },
      error: () => this.message = '❌ Failed to generate timetable.'
    });
  }

  /** ✅ Get timetables by student */
  getByStudent() {
    if (!this.searchStudentId) {
      this.message = '⚠ Please enter a student ID.';
      return;
    }

    this.timetableService.getByStudent(this.searchStudentId).subscribe({
      next: (data) => {
        this.timetables = data;
        this.message = `✅ Found timetables for student ${this.searchStudentId}`;
      },
      error: () => this.message = '❌ Failed to fetch timetables by student.'
    });
  }

  /** ✅ Get timetables by semester */
  getBySemester() {
    if (!this.searchSemester) {
      this.message = '⚠ Please enter a semester.';
      return;
    }

    this.timetableService.getBySemester(this.searchSemester).subscribe({
      next: (data) => {
        this.timetables = data;
        this.message = `✅ Found timetables for semester ${this.searchSemester}`;
      },
      error: () => this.message = '❌ Failed to fetch timetables by semester.'
    });
  }
}
