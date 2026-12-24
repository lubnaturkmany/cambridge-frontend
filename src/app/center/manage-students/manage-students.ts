import { Component, computed, inject, signal } from '@angular/core';
import { NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Student } from '../../models/student';
import { StudentService } from '../../services/student';
import { CenterContextService } from '../../services/center-context';

@Component({
  selector: 'app-manage-students',
  imports: [ReactiveFormsModule],
  templateUrl: './manage-students.html',
  styleUrl: './manage-students.css',
})
export class ManageStudents {
  private fb = inject(NonNullableFormBuilder);
  private studentService = inject(StudentService);
  private centerContext = inject(CenterContextService);

  selectedCenter = this.centerContext.selectedCenter;
  selectedCenterId = this.centerContext.selectedCenterId;

  searchTrem = signal('');
  editingStudentId = signal<number | null>(null);
  showForm = signal(false);

  filteredStudents = computed(() => {
    const centerId = this.selectedCenterId();
    const search = this.searchTrem().trim().toLowerCase();
    if (centerId === null) {
      return [];
    }
    return this.studentService.getStudentsByCenter(centerId).filter(student =>
      student.fullName.toLowerCase().includes(search)
    );
  });

  studentForm = this.fb.group({
    fullName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone:['', Validators.required]
  });

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTrem.set(value);
  }

  openAddForm(): void {
    if (this.selectedCenterId() === null) {
      return;
    }

    this.editingStudentId.set(null);
    this.studentForm.reset();
    this.showForm.set(true);
  }

  editStudent(student: Student): void {
    const centerId = this.selectedCenterId();
    if (
      centerId === null ||
      student.trainingCenterId !== centerId
    ) {
      return;
    }
    this.editingStudentId.set(student.id);
    this.studentForm.setValue({
      fullName: student.fullName,
      email: student.email,
      phone: student.phone
    });
    this.showForm.set(true);
  }
  saveStudent(): void {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }
    const centerId = this.selectedCenterId();
    if (centerId === null) {
      return;
    }
    const formValue = this.studentForm.getRawValue();
    const editingId = this.editingStudentId();
    if (editingId !== null) {
      const existingStudent =
      this.studentService.findStudentById(editingId);
      if (
        !existingStudent ||
        existingStudent.trainingCenterId !== centerId
      ) {
        return;
      }
      const updatedStudent: Student = {
        id:editingId,
        fullName: formValue.fullName.trim(),
        email: formValue.email.trim(),
        phone: formValue.phone.trim(),
        trainingCenterId: centerId
      };
      this.studentService.updateStudent(editingId, updatedStudent);
    } else {
      this.studentService.addStudent({
        fullName: formValue.fullName.trim(),
        email: formValue.email.trim(),
        phone: formValue.phone.trim(),
        trainingCenterId: centerId
      });
    }
    this.cancelForm();
  }
  removeStudent(student: Student): void {
    const centerId = this.selectedCenterId();
    if (
      centerId === null ||
      student.trainingCenterId !== centerId
    ) {
      return;
    }
    const confirmed = window.confirm(
      `Are you sure you want to remove ${student.fullName}?`
    );
    if (confirmed) {
      this.studentService.removeStudent(student.id);
    }
  }

  cancelForm(): void {
    this.studentForm.reset();
    this.editingStudentId.set(null);
    this.showForm.set(false);
  }
}
