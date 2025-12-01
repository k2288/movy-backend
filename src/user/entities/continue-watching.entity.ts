import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from './user.entity';
import { Movie } from '../../movie/entities/movie.entity';
import { Episode } from '../../series/entities/episode.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('continue_watching')
export class ContinueWatching {
  @ApiProperty({ description: 'The unique identifier for the continue watching entry.' })
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.continueWatching, { onDelete: 'CASCADE' })
  user: User;

  @ManyToOne(() => Movie, { nullable: true, onDelete: 'CASCADE' })
  movie: Movie;

  @ManyToOne(() => Episode, { nullable: true, onDelete: 'CASCADE' })
  episode: Episode;

  @ApiProperty({ description: 'The progress of the user in the movie or episode, in seconds.' })
  @Column()
  progress: number;

  @ApiProperty({ description: 'The timestamp of when the entry was created.' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'The timestamp of when the entry was last updated.' })
  @UpdateDateColumn()
  updatedAt: Date;
}
