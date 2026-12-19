import { Component, inject, computed } from '@angular/core';

import { TrainingCenterService } from '../services/training-center';
import { TrainerService } from '../services/trainer';

@Component({
  selector: 'app-admin-dashboard',
  imports: [],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard {
  private centerService = inject(TrainingCenterService);
  private trainerService = inject(TrainerService);

  // training center statistics
  totalCenters = computed (() =>
    this.centerService.centers().length
  );
  activeCenters = computed (() =>
    this.centerService.centers().filter(
      center => center.accreditationStatus === 'Active'
    ).length
  );

  inactiveCenters = computed(() =>
  this.centerService.centers().filter(
    center => center.accreditationStatus === 'Inactive'
  ).length
);

// trainers statistics
totalTrainers = computed(() =>
  this.trainerService.trainers().length
);

activeTrainers = computed(() =>
  this.trainerService.trainers().filter(
    trainer => trainer.accreditationStatus === 'Active'
  ).length
);

inactiveTrainers = computed(() =>
  this.trainerService.trainers().filter(
    trainer => trainer.accreditationStatus === 'Inactive'
  ).length
);
}
