import { Entity,PrimaryGeneratedColumn,Column } from "typeorm";

@Entity()
export class employee{
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    name:string

    @Column()
    position:string

    @Column()
    department:string
}