import { Component } from '@angular/core';
import { Trainer } from '../models/trainer';
import { TrainingCenter } from '../models/training-center';

import { trainers } from '../data/trainers';
import { trainingCenters } from '../data/training-centers';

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
  allTrainers: Trainer[] = trainers;
  allCenters: TrainingCenter[] = trainingCenters;

  searchTerm: string = ' ';
  onSearch(event: Event): void{
    const input = event.target as   HTMLInputElement;
    this.searchTerm = input.value;
  }

  get activeTrainers(): TrainerWithCenter[] {
    return this.allTrainers
      .filter(trainer => trainer.accreditationStatus === 'Active')
      .map(trainer => {
        const center = this.allCenters.find(
          center => center.id === trainer.trainingCenterId
        );

        return {
          ...trainer,
          trainingCenterName: center?.name ?? '',
          centerIsActive: center?.accreditationStatus === 'Active'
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
