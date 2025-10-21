import { Routes } from '@angular/router';
import { Documentation } from './documentation/documentation';
import { Crud } from './crud/crud';
import { Productos } from './productos/components/productos.component';
import { Facturas } from './facturas/components/facturas.component';

export default [
    { path: 'productos', component: Productos },
    { path: 'facturas', component: Facturas},
    { path: 'documentation', component: Documentation },
    { path: 'crud', component: Crud },
    { path: '**', redirectTo: '/notfound' }
] as Routes;
