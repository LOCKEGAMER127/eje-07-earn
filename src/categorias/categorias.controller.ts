import { Body, Controller,Get, Param, Post, Put, Delete } from '@nestjs/common';
import { Categoria } from './modeles/categorias';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { CategoriasService } from './categorias.service';


@Controller('categorias')
export class CategoriasController {

    constructor(private categoriasService: CategoriasService){
    }
    
    @Get()
    getAll():Categoria[]{
        return this.categoriasService.getAll();
    }

    @Get(':id')
    getOne(@Param('id')id : number): Categoria{
        return this.categoriasService.getCategoriaById(id);
    }

    @Post()
    create(@Body() nuevaCategoria: CreateCategoriaDto): Categoria {
        return this.categoriasService.createCategoria(nuevaCategoria);
    }

    @Put(':id')
    update(@Param('id') id: number, @Body() categoriaActualizada: CreateCategoriaDto): Categoria{
        return this.categoriasService.updateCategoria(id, categoriaActualizada);
    }

    @Delete(':id')
    delete(@Param('id') id:number) : void {
        this.categoriasService.DelateCategoria(id);
    }
}