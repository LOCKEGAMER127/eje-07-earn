import { Injectable } from '@nestjs/common';
import { Categoria } from './modeles/categorias';
import { CreateCategoriaDto } from './dto/create-categoria.dto';

@Injectable()
export class CategoriasService {

    private Categorias: Categoria[] = [];
    private idContador: number = 1;

    //crear categoria
    createCategoria(nuevaCategoria: CreateCategoriaDto): Categoria{
        const categoria: Categoria = {
            id:this.idContador,
            nombre:nuevaCategoria.nombre,
            descripcion:nuevaCategoria.descripcion,
        };

        this.Categorias.push(categoria);
        this.idContador+=1;
        return categoria;
    }

    getAll(): Categoria[]{
        return this.Categorias;
    }

    getCategoriaById(id: number): Categoria{
        return this.Categorias.find((Categoria) => Categoria.id == id)!;
    }

    updateCategoria(id:number, categoria:(CreateCategoriaDto)): Categoria{
        const categoriaUpdate = this.getCategoriaById(id);
        if(categoriaUpdate){
            categoriaUpdate.nombre = categoria.nombre;
            categoriaUpdate.descripcion = categoria.descripcion;
        }
        return categoriaUpdate;
    }

    DelateCategoria(id: number): void{
        this.Categorias = this.Categorias.filter((Categoria) => Categoria.id != id);
    }

}    