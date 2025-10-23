import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { employee} from './employees.entity';
import { Repository } from 'typeorm';

@Injectable()
export class EmployeesService {
    constructor(
        @InjectRepository(employee)
        private employeeRepository:Repository<employee>
    ){}
    async create(employeeData:Partial<employee>):Promise<employee>{
        const employee=this.employeeRepository.create(employeeData);
        return this.employeeRepository.save(employee);
    }
}
