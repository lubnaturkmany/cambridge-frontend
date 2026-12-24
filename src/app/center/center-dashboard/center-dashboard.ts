import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CenterContextService } from '../../services/center-context';
import { StudentService } from '../../services/student';
import { CourseService } from '../../services/course';
import { TrainerService } from '../../services/trainer';

@Component({
  selector: 'app-center-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './center-dashboard.html',
  styleUrl: './center-dashboard.css'
})
export class CenterDashboard {
  private centerContext = inject(CenterContextService);
  private studentService = inject(StudentService);
  private courseService = inject(CourseService);
  private trainerService = inject(TrainerService);

  selectedCenter = this.centerContext.selectedCenter;
  totalStudents = computed(() => {
    const centerId = this.centerContext.selectedCenterId();
    if (centerId === null) {
      return 0;
    }
    return this.studentService
      .getStudentsByCenter(centerId).length;
  });

  totalCourses = computed(() => {
    const centerId = this.centerContext.selectedCenterId();
    if (centerId === null) {
      return 0;
    }
    return this.courseService
      .getCoursesByCenter(centerId).length;
  });

  totalTrainers = computed(() => {
    const centerId = this.centerContext.selectedCenterId();
    if (centerId === null) {
      return 0;
    }
    return this.trainerService.trainers().filter(
      trainer => trainer.trainingCenterId === centerId
    ).length;
  });
}
