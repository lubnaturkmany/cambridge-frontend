import { Injectable, computed, inject, signal } from "@angular/core";
import { TrainingCenterService } from "./training-center";

@Injectable({
  providedIn: 'root'
})
export class CenterContextService {
  private trainingCenterService = inject(TrainingCenterService);

  readonly centers = this.trainingCenterService.centers;

  readonly selectedCenterId = signal<number | null>(
    this.centers()[0]?.id ?? null
  );

  readonly selectedCenter = computed(() => {
    const id = this.selectedCenterId();
    if (id === null) {
      return undefined;
    }
    return this.centers().find(center => center.id === id);
  });

  selectCenter(id: number): void {
    const center = this.trainingCenterService.findCenterById(id);
    if(center) {
      this.selectedCenterId.set(center.id);
    }
  }
}

