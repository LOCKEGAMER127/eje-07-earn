import { Controller, Body, Get, Param, Post, Put, Delete } from '@nestjs/common';
import { Producto } from './models/productos';
import { CreateProductoDto } from './dto/create-producto.dto';
import { ProductosService } from './productos.service';

@Controller('productos')
export class ProductosController {

    constructor(private productosService: ProductosService){
    }

    @Get()
    getAll():Producto[]{
        return this.productosService.getAll();
    }

    @Get(':id')
    getOne(@Param('id')id : number): Producto{
        return this.productosService.getProductoById(id);
    }

    @Post()
    create(@Body() nuevoProducto: CreateProductoDto): Producto {
        return this.productosService.createProducto(nuevoProducto);
    }

    @Put(':id')
    update(@Param('id') id: number, @Body() productoActualizado: CreateProductoDto): Producto{
        return this.productosService.updateProducto(id, productoActualizado);
    }

    @Delete(':id')
    deleteP(@Param('id') id:number) : void {
        this.productosService.DeleteProducto(id);
    }

}
