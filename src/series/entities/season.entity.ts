import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Series } from './series.entity';
import { Episode } from './episode.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('seasons')
export class Season {
  @ApiProperty({ description: 'The unique identifier for the season.' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'The title of the season.' })
  @Column()
  title: string;

  @ApiProperty({ description: 'The season number.' })
  @Column()
  seasonNumber: number;

  @ApiProperty({ description: 'The release date of the season.' })
  @Column()
  releaseDate: Date;

  @ApiProperty({ description: 'The path to the poster image for the season.' })
  @Column()
  posterPath: string;

  @ManyToOne(() => Series, series => series.seasons, { onDelete: 'CASCADE' })
  series: Series;

  @ApiProperty({ description: 'The list of episodes in the season.' })
  @OneToMany(() => Episode, episode => episode.season, { cascade: true })
  episodes: Episode[];

  @ApiProperty({ description: 'The timestamp of when the season was created.' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'The timestamp of when the season was last updated.' })
  @UpdateDateColumn()
  updatedAt: Date;
}
