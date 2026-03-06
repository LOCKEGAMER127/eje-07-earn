import { Injectable } from '@nestjs/common';
import { Cliente } from './models/clientes';
import { CreateClienteDto } from './dto/create-cliente.dto';

@Injectable()
export class ClientesService {

    private Clientes: Cliente[] = [];
    private idContador: number = 1;

    //crear cliente
    createCliente(nuevoCliente: CreateClienteDto): Cliente{
        const cliente: Cliente = {
            id:this.idContador,
            nombre:nuevoCliente.nombre,
            email:nuevoCliente.email,
            telefono:nuevoCliente.telefono,
        };
        this.Clientes.push(cliente);
        this.idContador++;
        return cliente;
    }

    getAll(): Cliente[]{
        return this.Clientes;
    }

    getClienteById(id: number): Cliente{
        return this.Clientes.find((Cliente) => Cliente.id == id)!;
    }

    updateCliente(id:number, cliente:(CreateClienteDto)): Cliente{
        const clienteUpdate = this.getClienteById(id);
        if(clienteUpdate){
            clienteUpdate.nombre = cliente.nombre;
            clienteUpdate.email = cliente.email;
            clienteUpdate.telefono = cliente.telefono;
        }
        return clienteUpdate;
    }

    DeleteCliente(id: number): void{
        this.Clientes = this.Clientes.filter((Cliente) => Cliente.id != id);
    }

}
