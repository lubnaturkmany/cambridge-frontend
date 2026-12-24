import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CenterContextService } from '../../services/center-context';

@Component({
  selector: 'app-center-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './center-layout.html',
  styleUrl: './center-layout.css',
})
export class CenterLayout {
  private centerContext = inject(CenterContextService);
  centers = this.centerContext.centers;
  selectedCenter = this.centerContext.selectedCenter;
  selectedCenterId = this.centerContext.selectedCenterId;

  onCenterChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const centerId = Number(select.value);
    this.centerContext.selectCenter(centerId);
  }
}
