import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { Heroe } from "./heroe/heroe.component";
import { Lista } from "./lista/lista.component";

@NgModule({
    declarations: [Heroe, Lista],
    exports: [Heroe, Lista],
    imports: [CommonModule]
})
export class HeroesModule {

}
