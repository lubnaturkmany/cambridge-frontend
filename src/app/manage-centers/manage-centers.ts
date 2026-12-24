import { Component, inject, computed } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { TrainingCenter } from '../models/training-center';
import { TrainingCenterService } from '../services/training-center';
import { FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-manage-centers',
  imports: [ReactiveFormsModule],
  templateUrl: './manage-centers.html',
  styleUrl: './manage-centers.css',
})
export class ManageCenters {
  private centerService = inject(TrainingCenterService);
  centers = this.centerService.centers;
  activeCenters = computed(() =>
    this.centers().filter(
      center => center.accreditationStatus === 'Active'
    ).length
  );
  inactiveCenters = computed(() =>
    this.centers().filter(
      center => center.accreditationStatus === 'Inactive'
    ).length
  );

  showForm = false;
  isEditing = false;
  editingID: number | null = null;


  centerForm = new FormGroup({
    name: new FormControl('', Validators.required),
    location: new FormControl('', Validators.required),
    description: new FormControl('', Validators.required),
    accreditationStatus: new FormControl(
      'Active',
      Validators.required
    ),
    accreditationDate: new FormControl('', Validators.required)
  });

  hasError(controlName: string): boolean {
    const control = this.centerForm.get(controlName);
    return !!control && control.invalid && control.touched;
  }

  openAddForm(): void {
    this.isEditing = false;
    this.editingID = null;
    this.centerForm.reset({
      name: '',
      location: '',
      description: '',
      accreditationStatus: 'Active',
      accreditationDate: ''
    });
    this.showForm = true;
  }
  editCenter(center: TrainingCenter): void{
    this.isEditing = true;
    this.editingID = center.id;
    this.centerForm.patchValue({
      name: center.name,
      location: center.location,
      description: center.description,
      accreditationStatus: center.accreditationStatus,
      accreditationDate: center.accreditationDate
    });
    this.showForm = true;
  }

  onSubmit(): void{
    if(this.centerForm.invalid) {
      this.centerForm.markAllAsTouched();
      return;
    }
    const formValue = this.centerForm.getRawValue();
    const centerData: TrainingCenter = {
      id: this.editingID ?? this.generateUniqueId(),
      name: formValue.name!.trim(),
      location: formValue.location!.trim(),
      description: formValue.description!.trim(),
      accreditationStatus: formValue.accreditationStatus!,
      accreditationDate: formValue.accreditationDate!
    };
    if (this.isEditing && this.editingID !== null) {
      this.centerService.updateCenter(this.editingID, centerData);
    } else {
      this.centerService.addCenter(centerData);
    }
    this.closeForm();
  }

  private generateUniqueId(): number {
    const allCenters = this.centerService.getAllCenters();
    return Math.max(0, ...allCenters.map(center => center.id))+1;
  }

  withdrawCenter(center: TrainingCenter): void {
    if (center.accreditationStatus === 'Inactive') {
      return;
    }
    const confirmed = window.confirm(
      `Are you sure you want to withdraw accreditation form ${center.name}?`
    );
    if (confirmed) {
      this.centerService.withdrawCenterAccreditation(center.id);
    }
  }

  closeForm(): void {
    this.showForm = false;
    this.isEditing = false;
    this.editingID = null;

    this.centerForm.reset({
      name: '',
      location: '',
      description: '',
      accreditationStatus: '',
      accreditationDate: ''
    });
  }
}
