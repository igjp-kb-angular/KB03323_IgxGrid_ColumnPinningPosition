import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ColumnPinningPosition } from '@infragistics/igniteui-angular/core';
import {
  IgxGridToolbarActionsComponent,
  IgxGridToolbarComponent,
  IgxGridToolbarPinningComponent,
  IPinningConfig,
} from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';
import { IgxSwitchComponent } from '@infragistics/igniteui-angular/switch';
import { DATA } from './customers';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IgxGridComponent,
    IgxGridToolbarComponent,
    IgxGridToolbarActionsComponent,
    IgxGridToolbarPinningComponent,
    IgxSwitchComponent,
  ],
})
export class Home {
  protected readonly data = DATA;
  protected readonly pinningConfig = signal<IPinningConfig>({ columns: ColumnPinningPosition.Start });

  protected changePinningPosition() {
    const position =
      this.pinningConfig().columns === ColumnPinningPosition.Start ? ColumnPinningPosition.End : ColumnPinningPosition.Start;
    this.pinningConfig.set({ ...this.pinningConfig(), columns: position });
  }
}
