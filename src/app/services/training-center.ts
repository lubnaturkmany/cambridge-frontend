import { Injectable, signal, computed } from '@angular/core';
import { TrainingCenter } from '../models/training-center';
import { trainingCenters } from '../data/training-centers';

@Injectable({
  providedIn: 'root',
})
export class TrainingCenterService {

  // shared in-memory data
  private centersState = signal<TrainingCenter[]>(trainingCenters);

  // Read only reactive
  readonly centers = this.centersState.asReadonly();

  //publicly accredited centers
  readonly publiclyAccreditedCenters = computed(() =>
    this.centers().filter(
      center => center.accreditationStatus === 'Active'
    )
  );

  // get all centers
  getAllCenters(): TrainingCenter[] {
    return this.centers();
  }

  // get publicly accredited centers
  getPubliclyAccreditedCenters(): TrainingCenter[] {
    return this.publiclyAccreditedCenters();
  }

  // find center by ID
  findCenterById(id: number): TrainingCenter | undefined {
    return this.centers().find(center => center.id === id);
  }

  // add center
  addCenter(center: TrainingCenter): void {
    this.centersState.update(centers => [
      ...centers,
      center
    ]);
  }

  // update center
  updateCenter(id: number, updatedCenter: TrainingCenter): void {
    this.centersState.update(centers =>
      centers.map(center =>
        center.id === id ? updatedCenter : center
      )
    );
  }

  // withdraw center accreditation
  withdrawCenterAccreditation(id: number): void {
    this.centersState.update(centers =>
      centers.map(center =>
        center.id === id
        ? { ...center, accreditationStatus: "Inactive"}
        : center
      )
    );
  }
}
