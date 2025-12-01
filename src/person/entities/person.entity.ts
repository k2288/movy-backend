import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Cast } from '../cast/entities/cast.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('persons')
export class Person {
  @ApiProperty({ description: 'The unique identifier for the person.' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'The name of the person.' })
  @Column()
  name: string;

  @ApiProperty({ description: 'A brief biography of the person.' })
  @Column('text')
  biography: string;

  @ApiProperty({ description: 'The birth date of the person.' })
  @Column()
  birthDate: Date;

  @ApiProperty({ description: 'The path to the profile image of the person.' })
  @Column()
  profilePath: string;

  @OneToMany(() => Cast, cast => cast.person)
  cast: Cast[];

  @ApiProperty({ description: 'The timestamp of when the person was created.' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'The timestamp of when the person was last updated.' })
  @UpdateDateColumn()
  updatedAt: Date;
}
