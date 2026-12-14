import { Component } from '@angular/core';
import { TrainingCenter } from '../models/training-center';
import { trainingCenters } from '../data/training-centers';

@Component({
  selector: 'app-training-centers',
  imports: [],
  templateUrl: './training-centers.html',
  styleUrl: './training-centers.css',
})
export class TrainingCenters {
  centers: TrainingCenter[]= trainingCenters;
  searchTerm: string = ' ';
  onSearch(event: Event): void{
    const input = event.target as   HTMLInputElement;
    this.searchTerm = input.value;
  }

  get activeCenters(): TrainingCenter[] {
    return this.centers.filter(
      center => center.accreditationStatus ==='Active' &&
      center.name.toLowerCase().includes(this.searchTerm.trim().toLowerCase())
    );
  }

}
