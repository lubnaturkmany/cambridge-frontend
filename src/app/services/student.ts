import { Injectable, inject, signal } from "@angular/core";
import { Student } from "../models/student";
import { students } from "../data/students";
import { TrainingCenterService } from "./training-center";

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private trainingCenterService = inject(TrainingCenterService);
  private studentsState = signal<Student[]>(students);
  readonly students = this.studentsState.asReadonly();

  getStudentsByCenter(centerId: number): Student[] {
    return this.students().filter(
      student => student.trainingCenterId === centerId
    );
  }

  findStudentById(id: number): Student | undefined {
    return this.students().find(
      student => student.id === id
    );
  }

  addStudent(student: Omit<Student, 'id'>): void {
    const center = this.trainingCenterService.findCenterById(
      student.trainingCenterId
    );
    if (!center) {
      throw new Error ('Training center does not exist.')
    }
    const newId = Math.max(
      0,
      ...this.students().map(student => student.id)
    ) + 1;

    const newStudent: Student = {
      id: newId,
      ...student
    };

    this.studentsState.update(currentStudents  => [
      ...currentStudents ,
      newStudent
    ]);
  }

  updateStudent(id: number, updateStudent: Student): void {
    const center = this.trainingCenterService.findCenterById(
      updateStudent.trainingCenterId
    );

    if(!center) {
      throw new Error('Training center does not exist.');
    }
    this.studentsState.update(students =>
      students.map(student =>
        student.id === id
        ? { ...updateStudent, id}
        : student
      )
    );
  }

  removeStudent(id: number): void {
    this.studentsState.update(students =>
      students.filter(student => student.id !== id)
    );
  }
}
