import { IsString, IsNotEmpty, IsNumber, IsDateString, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

class SubtitleDto {
  @IsString()
  @IsNotEmpty()
  lang: string;

  @IsString()
  @IsNotEmpty()
  url: string;
}

class StreamingSourceDto {
  @IsString()
  @IsNotEmpty()
  quality: string;

  @IsString()
  @IsNotEmpty()
  format: string;

  @IsString()
  @IsNotEmpty()
  language: string;

  @IsString()
  @IsNotEmpty()
  audioType: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SubtitleDto)
  subtitle: SubtitleDto[];

  @IsString()
  @IsNotEmpty()
  url: string;
}

export class CreateEpisodeDto {
  @ApiProperty({ description: 'The title of the episode.' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ description: 'A brief description of the episode.' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ description: 'The episode number.' })
  @IsNumber()
  episodeNumber: number;

  @ApiProperty({ description: 'The release date of the episode.' })
  @IsDateString()
  releaseDate: Date;

  @ApiProperty({ description: 'The runtime of the episode in minutes.' })
  @IsNumber()
  runtime: number;

  @ApiProperty({ description: 'A list of streaming sources for the episode.' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => StreamingSourceDto)
  streamingSources: StreamingSourceDto[];
}
