import { Component, OnInit } from '@angular/core';
import { FluidModule } from 'primeng/fluid';

@Component({
    selector: 'app-facturas',
    imports: [FluidModule],
    templateUrl: './facturas.component.html',
    //styleUrls: ['./facturas.component.scss']
})
export class Facturas implements OnInit {
    constructor() { }

    ngOnInit(): void { }
}
