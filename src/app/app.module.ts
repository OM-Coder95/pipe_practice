import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { FirstComponent } from './shared/component/first/first.component';
import { StudentComponent } from './shared/component/student/student.component';
import { ReversePipe } from './shared/pipes/reverse.pipe';
import { PrefixPipe } from './shared/pipes/prefix.pipe';
import { TruncatePipe } from './shared/pipes/truncate.pipe';
import { PowerPipe } from './shared/pipes/power.pipe';
import { PlayerFilterComponent } from './shared/component/player-filter/player-filter.component';
import { TeamFilterPipe } from './shared/pipes/team-filter.pipe';
import { Filter2Component } from './shared/component/filter2/filter2.component';
import { ProductFilterPipe } from './shared/pipes/product-filter.pipe';

@NgModule({
  declarations: [
    AppComponent,
    FirstComponent,
    StudentComponent,
    ReversePipe,
    PrefixPipe,
    TruncatePipe,
    PowerPipe,
    PlayerFilterComponent,
    TeamFilterPipe,
    Filter2Component,
    ProductFilterPipe
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
