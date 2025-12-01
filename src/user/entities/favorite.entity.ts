import { Entity, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from './user.entity';
import { Movie } from '../../movie/entities/movie.entity';
import { Series } from '../../series/entities/series.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('favorites')
export class Favorite {
  @ApiProperty({ description: 'The unique identifier for the favorite entry.' })
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.favorites, { onDelete: 'CASCADE' })
  user: User;

  @ManyToOne(() => Movie, { nullable: true, onDelete: 'CASCADE' })
  movie: Movie;

  @ManyToOne(() => Series, { nullable: true, onDelete: 'CASCADE' })
  series: Series;

  @ApiProperty({ description: 'The timestamp of when the entry was created.' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'The timestamp of when the entry was last updated.' })
  @UpdateDateColumn()
  updatedAt: Date;
}
