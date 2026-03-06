import { Body, Controller,Get, Param, Post, Put, Delete } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { Cliente } from './models/clientes';
import { CreateClienteDto } from './dto/create-cliente.dto';

@Controller('clientes')
export class ClientesController {

    constructor(private clientesService: ClientesService){
    }

    @Get()
    getAll():Cliente[]{
        return this.clientesService.getAll();
    }

    @Get(':id')
    getOne(@Param('id')id : number): Cliente{
        return this.clientesService.getClienteById(id);
    }

    @Post()
    create(@Body() nuevoCliente: CreateClienteDto): Cliente {
        return this.clientesService.createCliente(nuevoCliente);
    }

    @Put(':id')
    update(@Param('id') id: number, @Body() clienteActualizado: CreateClienteDto): Cliente{
        return this.clientesService.updateCliente(id, clienteActualizado);
    }

    @Delete(':id')
    delete(@Param('id') id:number) : void {
        this.clientesService.DeleteCliente(id);
    }

}
