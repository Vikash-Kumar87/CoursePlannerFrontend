import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgxGraphModule, Node, Edge } from '@swimlane/ngx-graph';
import { RecommendationService, Recommendation } from '../../core/recommendation.service';

@Component({
  selector: 'app-elective-matcher',
  standalone: true,
  imports: [CommonModule, FormsModule, NgxGraphModule],
  templateUrl: './elective-matcher.component.html',
  styleUrls: ['./elective-matcher.component.css']
})
export class ElectiveMatcherComponent implements OnInit {

  recommendations: Recommendation[] = [];
  studentId: string = '';
  newCourseId: string = '';
  newMessage: string = '';
  loading: boolean = false;

  // ✅ Graph data
  nodes: Node[] = [];
  links: Edge[] = [];

  constructor(private recService: RecommendationService) {}

  ngOnInit(): void {
    this.loadAll();
  }

  // ========== CRUD ==========
  loadAll(): void {
    this.recService.getAll().subscribe({
      next: (data) => {
        this.recommendations = data;
        this.buildGraph();
      },
      error: (err) => console.error('Error loading recommendations', err)
    });
  }

  loadByStudent(): void {
    if (!this.studentId.trim()) return;
    this.recService.getByStudent(this.studentId).subscribe({
      next: (data) => {
        this.recommendations = data;
        this.buildGraph();
      },
      error: (err) => console.error('Error loading student recommendations', err)
    });
  }

  addManual(): void {
    if (!this.studentId.trim() || !this.newCourseId.trim() || !this.newMessage.trim()) return;

    const rec: Recommendation = {
      studentId: this.studentId,
      courseId: this.newCourseId,
      message: this.newMessage,
      status: 'unseen',
      timestamp: new Date().toISOString(),
      reason: '',
      shortMessage: ''
    };

    this.recService.create(rec).subscribe({
      next: () => {
        this.loadByStudent();
        this.newCourseId = '';
        this.newMessage = '';
      },
      error: (err) => console.error('Error creating recommendation', err)
    });
  }

  autoGenerate(): void {
    if (!this.studentId.trim()) return;
    this.loading = true;

    this.recService.autoGenerate(this.studentId).subscribe({
      next: (data) => {
        this.recommendations.push(data);
        this.buildGraph();
        this.loading = false;
      },
      error: (err) => {
        console.error('Error auto-generating recommendation', err);
        this.loading = false;
      }
    });
  }

  markSeen(id: string): void {
    this.recService.markSeen(id).subscribe({
      next: () => this.loadByStudent(),
      error: (err) => console.error('Error marking as seen', err)
    });
  }

  // ===== Delete with confirmation =====
  confirmDelete(id: string): void {
    const confirmed = window.confirm("Are you sure you want to delete this recommendation?");
    if (confirmed) {
      this.delete(id);
    }
  }

  delete(id: string): void {
    this.recService.delete(id).subscribe({
      next: () => {
        // Remove from local array instead of reloading all
        this.recommendations = this.recommendations.filter(rec => rec.id !== id);
        this.buildGraph();
      },
      error: (err) => console.error('Error deleting recommendation', err)
    });
  }

  // ===== Graph =====
  buildGraph(): void {
    const uniqueCourses = new Set(this.recommendations.map(r => r.courseId));

    this.nodes = Array.from(uniqueCourses).map(courseId => ({
      id: courseId,
      label: courseId
    }));

    this.links = [];
    for (let i = 0; i < this.recommendations.length - 1; i++) {
      this.links.push({
        id: `link-${i}`,
        source: this.recommendations[i].courseId,
        target: this.recommendations[i + 1].courseId,
        label: ''
      });
    }
  }
}
