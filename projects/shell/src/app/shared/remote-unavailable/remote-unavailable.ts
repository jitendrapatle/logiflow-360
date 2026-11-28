import {
  Component,
  inject
} from '@angular/core';

import {
  ActivatedRoute,
  RouterLink
} from '@angular/router';

@Component({
  selector: 'app-remote-unavailable',
  imports: [RouterLink],
  templateUrl: './remote-unavailable.html',
  styleUrl: './remote-unavailable.scss'
})
export class RemoteUnavailable {

  private readonly route =
    inject(ActivatedRoute);

  readonly featureName =
    this.route.snapshot.data['featureName']
      ?? 'Requested module';

  retry(): void {

    window.location.reload();

  }

}