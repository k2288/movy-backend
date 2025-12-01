import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Movie } from './movie.entity';
import { Episode } from '../../series/entities/episode.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('streaming_sources')
export class StreamingSource {
  @ApiProperty({ description: 'The unique identifier for the streaming source.' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'The quality of the video (e.g., 720p, 1080p, 4K).' })
  @Column()
  quality: string;

  @ApiProperty({ description: 'The format of the video file (e.g., mp4, mkv, hls).' })
  @Column()
  format: string;

  @ApiProperty({ description: 'The language of the audio track.' })
  @Column()
  language: string;

  @ApiProperty({ description: 'The audio type (e.g., stereo, 5.1).' })
  @Column()
  audioType: string;

  @ApiProperty({ description: 'A list of available subtitles.' })
  @Column({ type: 'json', nullable: true })
  subtitle: { lang: string; url: string }[];

  @ApiProperty({ description: 'The URL of the video file.' })
  @Column()
  url: string;

  @ManyToOne(() => Movie, movie => movie.streamingSources, { onDelete: 'CASCADE' })
  movie: Movie;

  @ManyToOne(() => Episode, episode => episode.streamingSources, { onDelete: 'CASCADE' })
  episode: Episode;
}
