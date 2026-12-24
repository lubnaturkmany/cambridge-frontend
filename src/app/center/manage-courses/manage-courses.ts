import { Component, computed, inject, signal } from '@angular/core';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';

import { Course } from '../../models/course';
import { CourseService } from '../../services/course';
import { TrainerService } from '../../services/trainer';
import { CenterContextService } from '../../services/center-context';

const dateOrderValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  const startDate = control.get('startDate')?.value;
  const endDate = control.get('endDate')?.value;

  if (!startDate || !endDate) {
    return null;
  }

  return endDate < startDate
    ? { invalidDateOrder: true }
    : null;
};

@Component({
  selector: 'app-manage-courses',
  imports: [ReactiveFormsModule],
  templateUrl: './manage-courses.html',
  styleUrl: './manage-courses.css',
})
export class ManageCourses {
  private fb = inject(NonNullableFormBuilder);
  private courseService = inject(CourseService);
  private trainerService = inject(TrainerService);
  private centerContext = inject(CenterContextService);

  selectedCenter = this.centerContext.selectedCenter;
  selectedCenterId = this.centerContext.selectedCenterId;

  searchTerm = signal('');
  showForm = signal(false);
  editingCourseId = signal<number | null>(null);
  errorMessage = signal('');

  availableTrainers = computed(() => {
  const centerId = this.selectedCenterId();
  if (centerId === null) {
    return [];
  }
  return this.trainerService.getTrainersByCenter(centerId);
});

  filteredCourses = computed(() => {
    const centerId = this.selectedCenterId();
    const search = this.searchTerm().trim().toLowerCase();
    if (centerId === null) {
      return [];
    }
    return this.courseService.courses().filter(course =>
      course.trainingCenterId === centerId &&
      course.title.toLowerCase().includes(search)
    );
  });

  courseForm = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    trainerId: [0, [Validators.required, Validators.min(1)]],
    trainingHours: [1, [Validators.required, Validators.min(1)]],
    startDate: ['', Validators.required],
    endDate: ['', Validators.required]
  }, {
    validators: dateOrderValidator
  });

  onSearch(event: Event): void {
    this.searchTerm.set(
      (event.target as HTMLInputElement).value
    );
  }
  getTrainerName(trainerId: number): string {
    return this.trainerService.findTrainerById(trainerId)?.name
      ?? 'Unknown Trainer';
  }

  openAddForm(): void {
    if (this.selectedCenterId() === null) {
      return;
    }
    this.editingCourseId.set(null);
    this.errorMessage.set('');
    this.courseForm.reset({
      title: '',
      description: '',
      trainerId: 0,
      trainingHours: 1,
      startDate: '',
      endDate: ''
    });
    this.showForm.set(true);
  }

  editCourse(course: Course): void {
    const centerId = this.selectedCenterId();
    if (
      centerId === null ||
      course.trainingCenterId !== centerId
    ) {
      return;
    }
    this.editingCourseId.set(course.id);
    this.errorMessage.set('');
    this.courseForm.setValue({
      title: course.title,
      description: course.description,
      trainerId: course.trainerId,
      trainingHours: course.trainingHours,
      startDate: course.startDate,
      endDate: course.endDate
    });
    this.showForm.set(true);
  }

  saveCourse(): void {
    if (this.courseForm.invalid) {
      this.courseForm.markAllAsTouched();
      return;
    }
    const centerId = this.selectedCenterId();
    if (centerId === null) {
      return;
    }
    const formValue = this.courseForm.getRawValue();
    const editingId = this.editingCourseId();

    const courseData = {
      title: formValue.title.trim(),
      description: formValue.description.trim(),
      trainingCenterId: centerId,
      trainerId: Number(formValue.trainerId),
      trainingHours: Number(formValue.trainingHours),
      startDate: formValue.startDate,
      endDate: formValue.endDate
    };
    try {
      if (editingId !== null) {
        const existingCourse =
          this.courseService.findCourseById(editingId);
        if (
          !existingCourse ||
          existingCourse.trainingCenterId !== centerId
        ) {
          return;
        }
        const updatedCourse: Course = {
          id: editingId,
          ...courseData
        };
        this.courseService.updateCourse(editingId, updatedCourse);
      } else {
        this.courseService.addCourse(courseData);
      }
      this.cancelForm();
    } catch (error) {
      this.errorMessage.set(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      );
    }
  }

  removeCourse(course: Course): void {
    const centerId = this.selectedCenterId();
    if (
      centerId === null ||
      course.trainingCenterId !== centerId
    ) {
      return;
    }
    const confirmed = window.confirm(
      `Are you sure you want to remove "${course.title}"?`
    );
    if (confirmed) {
      this.courseService.removeCourse(course.id);
    }
  }

  cancelForm(): void {
    this.courseForm.reset({
      title: '',
      description: '',
      trainerId: 0,
      trainingHours: 1,
      startDate: '',
      endDate: ''
    });
    this.editingCourseId.set(null);
    this.errorMessage.set('');
    this.showForm.set(false);
  }
}
