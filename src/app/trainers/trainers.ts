import { Component, inject } from '@angular/core';
import { Trainer } from '../models/trainer';
import { TrainingCenterService } from '../services/training-center';
import { TrainerService } from '../services/trainer';

interface TrainerWithCenter extends Trainer {
  trainingCenterName: string;
  centerIsActive: boolean;
}

@Component({
  selector: 'app-trainers',
  imports: [],
  templateUrl: './trainers.html',
  styleUrl: './trainers.css',
})

export class Trainers {
  private trainerService = inject(TrainerService);
  private trainingCenterService = inject(TrainingCenterService);

  searchTerm: string = ' ';
  onSearch(event: Event): void{
    const input = event.target as   HTMLInputElement;
    this.searchTerm = input.value;
  }

  get activeTrainers(): TrainerWithCenter[] {
    const activeCenters = this.trainingCenterService
    .publiclyAccreditedCenters();

    const accreditedTrainers = this.trainerService
    .getPubliclyAccreditedTrainers();

    return accreditedTrainers
    .map(trainer => {
      const center = activeCenters.find(
        center => center.id === trainer.trainingCenterId
      );

      return {
        ...trainer,
        trainingCenterName: center?.name??'',
        centerIsActive:!!center
      };
    })
    .filter(trainer =>
      trainer.centerIsActive &&
      trainer.name.toLowerCase().includes(
        this.searchTerm.trim().toLowerCase()
      )
    );
  }
}
