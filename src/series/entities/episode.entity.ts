import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Season } from './season.entity';
import { StreamingSource } from '../../movie/entities/streaming-source.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('episodes')
export class Episode {
  @ApiProperty({ description: 'The unique identifier for the episode.' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'The title of the episode.' })
  @Column()
  title: string;

  @ApiProperty({ description: 'A brief description of the episode.' })
  @Column('text')
  description: string;

  @ApiProperty({ description: 'The episode number.' })
  @Column()
  episodeNumber: number;

  @ApiProperty({ description: 'The release date of the episode.' })
  @Column()
  releaseDate: Date;

  @ApiProperty({ description: 'The runtime of the episode in minutes.' })
  @Column()
  runtime: number;

  @ManyToOne(() => Season, season => season.episodes, { onDelete: 'CASCADE' })
  season: Season;

  @ApiProperty({ description: 'The list of available streaming sources for the episode.' })
  @OneToMany(() => StreamingSource, streamingSource => streamingSource.episode, { cascade: true })
  streamingSources: StreamingSource[];

  @ApiProperty({ description: 'The timestamp of when the episode was created.' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'The timestamp of when the episode was last updated.' })
  @UpdateDateColumn()
  updatedAt: Date;
}
