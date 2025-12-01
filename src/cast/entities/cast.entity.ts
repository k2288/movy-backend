import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Movie } from '../../movie/entities/movie.entity';
import { Series } from '../../series/entities/series.entity';
import { Person } from '../../person/entities/person.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('casts')
export class Cast {
  @ApiProperty({ description: 'The unique identifier for the cast entry.' })
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Movie, movie => movie.cast, { onDelete: 'CASCADE' })
  movie: Movie;

  @ManyToOne(() => Series, series => series.cast, { onDelete: 'CASCADE' })
  series: Series;

  @ManyToOne(() => Person, person => person.cast, { onDelete: 'CASCADE' })
  person: Person;

  @ApiProperty({ description: 'The name of the character.' })
  @Column()
  character: string;

  @ApiProperty({ description: 'The timestamp of when the cast entry was created.' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'The timestamp of when the cast entry was last updated.' })
  @UpdateDateColumn()
  updatedAt: Date;
}
