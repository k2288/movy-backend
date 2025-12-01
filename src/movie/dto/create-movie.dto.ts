import { IsString, IsNotEmpty, IsDateString, IsOptional, IsArray, ValidateNested } from 'class-validator';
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

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SubtitleDto)
  subtitle?: SubtitleDto[];

  @IsString()
  @IsNotEmpty()
  url: string;
}

export class CreateMovieDto {
  @ApiProperty({ description: 'The title of the movie.' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ description: 'A brief description of the movie.' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ description: 'The release date of the movie.' })
  @IsDateString()
  releaseDate: Date;

  @ApiProperty({ description: 'The path to the poster image.' })
  @IsString()
  @IsNotEmpty()
  posterPath: string;

  @ApiProperty({ description: 'The path to the backdrop image.' })
  @IsString()
  @IsNotEmpty()
  backdropPath: string;

  @ApiProperty({ description: 'A list of streaming sources for the movie.' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => StreamingSourceDto)
  streamingSources: StreamingSourceDto[];
}
