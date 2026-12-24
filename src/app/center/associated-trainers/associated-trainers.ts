import { Component, computed, inject } from '@angular/core';

import { TrainerService } from '../../services/trainer';
import { CenterContextService } from '../../services/center-context';

@Component({
  selector: 'app-associated-trainers',
  imports: [],
  templateUrl: './associated-trainers.html',
  styleUrl: './associated-trainers.css',
})
export class AssociatedTrainers {
  private trainerService = inject(TrainerService);
  private centerContext = inject(CenterContextService);
  selectedCenter = this.centerContext.selectedCenter;
  selectedCenterId = this.centerContext.selectedCenterId;
  associatedTrainers = computed(() => {
    const centerId = this.selectedCenterId();
    if (centerId === null) {
      return [];
    }
    return this.trainerService.getTrainersByCenter(centerId);
  });
}
