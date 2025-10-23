import {  Body, Controller, Post } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { employee } from './employees.entity';

@Controller('employees')
export class EmployeesController {
    constructor(private readonly employeeService:EmployeesService){}

    @Post()
    async createEmployee(@Body() body:Partial<employee>):Promise<employee>{
        return this.employeeService.create(body);
    }
}
