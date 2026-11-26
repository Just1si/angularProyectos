import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DbzAddPJComponent } from './components/dbz-add-pj/dbz-add-pj.component';
import { DbzListaComponent } from './components/dbz-lista/dbz-lista.component';
import { MainPageComponent } from './pages/main-page.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    DbzAddPJComponent,
    DbzListaComponent,
    MainPageComponent
  ],
  exports: [MainPageComponent]
})
export class DbzModule { }
