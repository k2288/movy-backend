import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToMany, JoinTable, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Season } from './season.entity';
import { Genre } from '../../genre/entities/genre.entity';
import { ApiProperty } from '@nestjs/swagger';
import { Cast } from '../../cast/entities/cast.entity';

@Entity('series')
export class Series {
  @ApiProperty({ description: 'The unique identifier for the series.' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'The title of the series.' })
  @Column()
  title: string;

  @ApiProperty({ description: 'A brief description of the series.' })
  @Column('text')
  description: string;

  @ApiProperty({ description: 'The release date of the first episode.' })
  @Column()
  releaseDate: Date;

  @ApiProperty({ description: 'The path to the poster image.' })
  @Column()
  posterPath: string;

  @ApiProperty({ description: 'The path to the backdrop image.' })
  @Column()
  backdropPath: string;

  @ApiProperty({ description: 'The list of genres associated with the series.' })
  @ManyToMany(() => Genre, genre => genre.series)
  @JoinTable({
    name: 'series_genres',
    joinColumn: { name: 'seriesId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'genreId', referencedColumnName: 'id' },
  })
  genres: Genre[];

  @ApiProperty({ description: 'The list of seasons in the series.' })
  @OneToMany(() => Season, season => season.series, { cascade: true })
  seasons: Season[];

  @ApiProperty({ description: 'The timestamp of when the series was created.' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'The timestamp of when the series was last updated.' })
  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Cast, cast => cast.series, { cascade: true })
  cast: Cast[];
}
