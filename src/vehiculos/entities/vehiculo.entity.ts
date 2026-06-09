import { Column, PrimaryGeneratedColumn } from 'typeorm';
export class Vehiculo {
  @PrimaryGeneratedColumn('uuid')
  id!: string;
  @Column({ unique: true })
  placa!: string;
  @Column()
  marca: string;

  @Column()
  anio!: number;
}
