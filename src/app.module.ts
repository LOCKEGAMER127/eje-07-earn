import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoriasController } from './categorias/categorias.controller';
import { CategoriasService } from './categorias/categorias.service';
import { ProductosController } from  './productos/productos.controller';
import { ProductosService } from './productos/productos.service';
import { ClientesController } from './clientes/clientes.controller';
import { ClientesService } from './clientes/clientes.service';


@Module({
  controllers: [AppController, CategoriasController, ProductosController, ClientesController],
  providers: [AppService, CategoriasService, ProductosService, ClientesService],
})
export class AppModule {}
