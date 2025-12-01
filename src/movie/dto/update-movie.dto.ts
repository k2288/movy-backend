import { IsString, IsOptional, IsDateString, IsArray, ValidateNested } from 'class-validator';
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

export class UpdateMovieDto {
  @ApiProperty({ description: 'The title of the movie.', required: false })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({ description: 'A brief description of the movie.', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'The release date of the movie.', required: false })
  @IsDateString()
  @IsOptional()
  releaseDate?: Date;

  @ApiProperty({ description: 'The path to the poster image.', required: false })
  @IsString()
  @IsOptional()
  posterPath?: string;

  @ApiProperty({ description: 'The path to the backdrop image.', required: false })
  @IsString()
  @IsOptional()
  backdropPath?: string;

  @ApiProperty({ description: 'A list of streaming sources for the movie.', required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => StreamingSourceDto)
  @IsOptional()
  streamingSources?: StreamingSourceDto[];
}
