import { Injectable } from '@nestjs/common';
import { Producto } from './models/productos';
import { CreateProductoDto } from './dto/create-producto.dto';

@Injectable()
export class ProductosService {

    private Productos: Producto[] = [];
    private idContador: number = 1;

    //crear producto
    createProducto(nuevoProducto: CreateProductoDto): Producto{
        const producto: Producto = {
            id:this.idContador,
            nombre:nuevoProducto.nombre,
            precio:nuevoProducto.precio,
        };
        this.Productos.push(producto);
        this.idContador++;
        return producto;
    }

    getAll(): Producto[]{
        return this.Productos;
    }

    getProductoById(id: number): Producto{
        return this.Productos.find((Producto) => Producto.id == id)!;
    }

    updateProducto(id:number, producto:(CreateProductoDto)): Producto{
        const productoUpdate = this.getProductoById(id);
        if(productoUpdate){
            productoUpdate.nombre = producto.nombre;
            productoUpdate.precio = producto.precio;
        }
        return productoUpdate;
    }

    DeleteProducto(id: number): void{
        this.Productos = this.Productos.filter((Producto) => Producto.id != id);
    }

}
