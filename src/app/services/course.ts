import { Injectable, inject, signal } from "@angular/core";

import { Course } from "../models/course";
import { courses } from '../data/courses';

import { TrainingCenterService } from "./training-center";
import { TrainerService } from "./trainer";

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private trainingCenterService = inject(TrainingCenterService);
  private trainerService = inject(TrainerService);
  private coursesState = signal<Course[]>(courses);
  readonly courses = this.coursesState.asReadonly();

  private nextId =
  Math.max(0, ...courses.map(courses => courses.id)) +1;
  private validateCourses(course: Omit<Course, 'id'>): void {
    const center = this.trainingCenterService.findCenterById(
      course.trainingCenterId
    );
    if (!center) {
      throw new Error('Training center does not exist');
    }
    const trainer = this.trainerService.findTrainerById(
      course.trainerId
    );
    if(!trainer) {
      throw new Error('Trainer does not exist.');
    }
    if (trainer.trainingCenterId !== course.trainingCenterId) {
      throw new Error('Trainer does not belong to this training center.');
    }
    if(!Number.isFinite(course.trainingHours) || course.trainingHours <= 0) {
      throw new Error('Training hours must be greater than zero.');
    }
    const startDate = new Date(course.startDate).getTime();
    const endDate = new Date(course.endDate).getTime();

    if(!Number.isFinite(startDate) || !Number.isFinite(endDate)) {
      throw new Error('Please enter valid course dates.');
    }
    if(endDate < startDate) {
      throw new Error('End date cannot be earlier than start date.');
    }
  }
  getAllCourses(): Course[] {
    return this.courses();
  }
  getCoursesByCenter(centerId: number): Course[] {
    return this.courses().filter(
      course => course.trainingCenterId === centerId
    );
  }
  findCourseById(id: number): Course | undefined {
    return this.courses().find(
      course => course.id === id
    );
  }
  addCourse(course: Omit<Course, 'id'>): void {
    this.validateCourses(course);
    const newCourse: Course = {
      id: this.nextId++,
      ...course
    };
    this.coursesState.update(courses => [
      ...courses,
      newCourse
    ]);
  }
  updateCourse(id: number, updateCourse: Course): void {
    const existingCourse = this.findCourseById(id);
    if(!existingCourse) {
      throw new Error('Course does not exist.');
    }
    const { id: ignoredId, ...courseData } = updateCourse;
    this.validateCourses(courseData);
    this.coursesState.update(courses =>
      courses.map(course =>
        course.id === id
        ? { ...courseData, id}
        : course
      )
    );
  }
  removeCourse(id: number): void {
    this.coursesState.update(courses =>
      courses.filter(course => course.id !== id)
    );
  }
}
