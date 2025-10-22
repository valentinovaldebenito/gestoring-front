import { LayoutService } from '@/layout/service/layout.service';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

interface IProducto {
    "marca": string,
    "descripcion": string,
    "precio": number,
    "activo": boolean
}

@Component({
    selector: 'app-productos',
    templateUrl: './productos.component.html',
    imports: [ButtonModule, TooltipModule, CommonModule]
    //styleUrls: ['./productos.component.scss']
})
export class Productos implements OnInit {
    productos: IProducto[] = [
        {
            "marca": "Volk Rays",
            "descripcion": "TE37",
            "precio": 300,
            "activo": true
        },
        {
            "marca": "Volk Rays",
            "descripcion": "TE37",
            "precio": 300,
            "activo": true
        },
        {
            "marca": "Volk Rays",
            "descripcion": "TE37",
            "precio": 300,
            "activo": true
        },
        {
            "marca": "Volk Rays",
            "descripcion": "TE37",
            "precio": 300,
            "activo": true
        },
        {
            "marca": "Volk Rays",
            "descripcion": "TE37",
            "precio": 300,
            "activo": true
        },
        {
            "marca": "Volk Rays",
            "descripcion": "TE37",
            "precio": 300,
            "activo": true
        },
        {
            "marca": "Volk Rays",
            "descripcion": "TE37",
            "precio": 300,
            "activo": true
        },
        {
            "marca": "Volk Rays",
            "descripcion": "TE37",
            "precio": 300,
            "activo": true
        },
        {
            "marca": "Volk Rays",
            "descripcion": "TE37",
            "precio": 300,
            "activo": true
        },
        {
            "marca": "Volk Rays",
            "descripcion": "TE37",
            "precio": 300,
            "activo": true
        },
        {
            "marca": "Volk Rays",
            "descripcion": "TE37",
            "precio": 300,
            "activo": true
        },
        {
            "marca": "Volk Rays",
            "descripcion": "TE37",
            "precio": 300,
            "activo": true
        },
        {
            "marca": "Volk Rays",
            "descripcion": "TE37",
            "precio": 300,
            "activo": true
        },
        {
            "marca": "Volk Rays",
            "descripcion": "TE37",
            "precio": 300,
            "activo": true
        },
    ]
    constructor(
        protected layoutService: LayoutService
    ) { }

    ngOnInit(): void { }

    nuevoProducto(){
        
    }

    editarProducto(producto: IProducto){

    }

    eliminarProducto(producto: IProducto){

    }
}
