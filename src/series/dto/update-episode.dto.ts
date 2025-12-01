import { IsString, IsOptional, IsNumber, IsDateString, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

class SubtitleDto {
  @IsString()
  @IsOptional()
  lang?: string;

  @IsString()
  @IsOptional()
  url?: string;
}

class StreamingSourceDto {
  @IsString()
  @IsOptional()
  quality?: string;

  @IsString()
  @IsOptional()
  format?: string;

  @IsString()
  @IsOptional()
  language?: string;

  @IsString()
  @IsOptional()
  audioType?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SubtitleDto)
  subtitle?: SubtitleDto[];

  @IsString()
  @IsOptional()
  url?: string;
}

export class UpdateEpisodeDto {
  @ApiProperty({ description: 'The title of the episode.', required: false })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({ description: 'A brief description of the episode.', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'The episode number.', required: false })
  @IsNumber()
  @IsOptional()
  episodeNumber?: number;

  @ApiProperty({ description: 'The release date of the episode.', required: false })
  @IsDateString()
  @IsOptional()
  releaseDate?: Date;

  @ApiProperty({ description: 'The runtime of the episode in minutes.', required: false })
  @IsNumber()
  @IsOptional()
  runtime?: number;

  @ApiProperty({ description: 'A list of streaming sources for the episode.', required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => StreamingSourceDto)
  @IsOptional()
  streamingSources?: StreamingSourceDto[];
}
