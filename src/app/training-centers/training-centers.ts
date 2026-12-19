import { Component, inject } from '@angular/core';
import { TrainingCenter } from '../models/training-center';
import { trainingCenters } from '../data/training-centers';
import { TrainingCenterService } from '../services/training-center';

@Component({
  selector: 'app-training-centers',
  imports: [],
  templateUrl: './training-centers.html',
  styleUrl: './training-centers.css',
})
export class TrainingCenters {
  private centerService = inject(TrainingCenterService);
  centers = this.centerService.publiclyAccreditedCenters;
  searchTerm: string = '';
  onSearch(event: Event): void{
    const input = event.target as   HTMLInputElement;
    this.searchTerm = input.value;
  }

  get activeCenters(): TrainingCenter[] {
    return this.centers().filter(
      center => center.accreditationStatus ==='Active' &&
      center.name.toLowerCase().includes(this.searchTerm.trim().toLowerCase())
    );
  }
}
