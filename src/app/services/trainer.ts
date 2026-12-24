import { computed, inject, Injectable, signal } from '@angular/core';
import { Trainer } from '../models/trainer';
import { trainers } from '../data/trainers';
import { TrainingCenterService } from './training-center';

@Injectable({
  providedIn: 'root',
})
export class TrainerService {

  // inject TrainingCenterService
  private trainingCenterService = inject(TrainingCenterService);

  // shared in-memory data
  private trainersState = signal<Trainer[]>(trainers);

  // read-only reactive
  readonly trainers = this.trainersState.asReadonly();

  // publicly accredited trainers
  readonly publiclyAccreditedTrainers = computed(() => {
    const activeCenterIds = new Set (
      this.trainingCenterService.publiclyAccreditedCenters()
      .map(center => center.id)
    );
    return this.trainers().filter(trainer =>
      trainer.accreditationStatus === 'Active' &&
      activeCenterIds.has(trainer.trainingCenterId)
    );
  });

  private valiidateTrainerCenter(centerId: number): void {
    const center = this.trainingCenterService.findCenterById(centerId);
    if (!center) {
      throw new Error('Training center does not exist.')
    }
  }

  // get all trainers
  getAllTrainers(): Trainer[] {
    return this.trainers();
  }
  // get publicly accredited trainers
  getPubliclyAccreditedTrainers(): Trainer[] {
    return this.publiclyAccreditedTrainers();
  }

  getTrainersByCenter(centerId: number): Trainer[] {
  return this.trainers().filter(
    trainer => trainer.trainingCenterId === centerId
  );
}

  // find trainer by ID
  findTrainerById(id: number): Trainer | undefined {
    return this.trainers().find(trainer => trainer.id === id);
  }

  // add trainer
  addTrainer(trainer: Trainer): void {
    this.valiidateTrainerCenter(trainer.trainingCenterId);
    this.trainersState.update(trainers => [
      ...trainers,
      trainer
    ]);
  }

  // update trainer
  updateTrainer(id: number, updateTrainer: Trainer): void {
    this.valiidateTrainerCenter(updateTrainer.trainingCenterId);
    this.trainersState.update(trainers =>
      trainers.map(trainer =>
        trainer.id === id ? updateTrainer : trainer
      )
    );
  }

  // withdraw trainer accreditation
  withdrawTrainerAccreditation(id: number): void {
    this.trainersState.update(trainers =>
      trainers.map(trainer =>
        trainer.id === id
        ? { ...trainer, accreditationStatus: 'Inactive'}
        : trainer
      )
    );
  }
}
