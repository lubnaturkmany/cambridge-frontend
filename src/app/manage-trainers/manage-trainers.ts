import { Component, inject, computed } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { Trainer } from '../models/trainer';
import { TrainingCenterService } from '../services/training-center';
import { TrainerService } from '../services/trainer';

@Component({
  selector: 'app-manage-trainers',
  imports: [ReactiveFormsModule],
  templateUrl: './manage-trainers.html',
  styleUrl: './manage-trainers.css',
})
export class ManageTrainers {
  private trainerService =inject(TrainerService);
  private centerService = inject(TrainingCenterService);
  trainers = this.trainerService.trainers;
  centers = this.centerService.centers;

  activeTrainers = computed (() =>
    this.trainers().filter(
      trainer => trainer.accreditationStatus === 'Active'
    ).length
  );

  inactiveTrainers = computed(() =>
    this.trainers().filter(
      trainer => trainer.accreditationStatus === 'Inactive'
    ).length
);

  showForm = false;
  isEditing = false;
  editingId: number | null = null;

  trainerForm = new FormGroup({
    name: new FormControl('', Validators.required),
    specialization: new FormControl('', Validators.required),
    trainingCenterId: new FormControl('', Validators.required),
    accreditationStatus: new FormControl('Active', Validators.required),
    accreditationDate: new FormControl('', Validators.required)
  });

  hasError(controlName: string): boolean {
    const control = this.trainerForm.get(controlName);
    return !!control && control.invalid && control.touched;
  }

  getCenterName(centerId: number): string {
    const center = this.centerService.findCenterById(centerId);
    return center ? center.name : 'Unknown Center';
  }

  openAddForm(): void {
    this.isEditing = false;
    this.editingId = null;
    this.trainerForm.reset({
      name: '',
      specialization: '',
      trainingCenterId: '',
      accreditationStatus: 'Active',
      accreditationDate: ''
    });
    this.showForm = true;
  }

  editTrainer(trainer: Trainer): void {
    this.isEditing = true;
    this.editingId = trainer.id;
    this.trainerForm.patchValue({
      name: trainer.name,
      specialization: trainer.specialization,
      trainingCenterId: String(trainer.trainingCenterId),
      accreditationStatus: trainer.accreditationStatus,
      accreditationDate: trainer.accreditationDate
    });
    this.showForm = true;
  }

  onSubmit(): void {
    if (this.trainerForm.invalid) {
      this.trainerForm.markAllAsTouched();
      return;
    }
    const formValue = this.trainerForm.getRawValue();
    const centerId = Number(formValue.trainingCenterId);
    const selectedCenter = this.centerService.findCenterById(centerId);

    if(!selectedCenter)
      {
        this.trainerForm.get('trainingCenterId')?.setErrors({ invalidCenter: true});
        this.trainerForm.get('trainingCenterId')?.markAllAsTouched();
        return;
  }
  const trainerData: Trainer = {
    id: this.editingId ?? this.generateUniqueId(),
    name: formValue.name!.trim(),
    specialization: formValue.specialization!.trim(),
    trainingCenterId: centerId,
    accreditationStatus: formValue.accreditationStatus!,
    accreditationDate: formValue.accreditationDate!
  };
  if (this.isEditing && this.editingId !== null) {
    this.trainerService.updateTrainer(this.editingId,trainerData);
  } else {
    this.trainerService.addTrainer(trainerData);
  }
  this.closeForm();
}

private generateUniqueId(): number {
  const allTrainers = this.trainerService.getAllTrainers();
  return Math.max(0, ...allTrainers.map(trainer => trainer.id))+1;
}
withdrawTrainer(trainer: Trainer): void {
  if (trainer.accreditationStatus == 'Inactive') {
    return;
  }
  const confirmed = window.confirm(
      `Are you sure you want to withdraw accreditation from ${trainer.name}?`
    );
    if (confirmed) {
      this.trainerService.withdrawTrainerAccreditation(trainer.id);
    }
}
closeForm(): void {
    this.showForm = false;
    this.isEditing = false;
    this.editingId = null;
    this.trainerForm.reset({
      name: '',
      specialization: '',
      trainingCenterId: '',
      accreditationStatus: 'Active',
      accreditationDate: ''
    });
  }
}
