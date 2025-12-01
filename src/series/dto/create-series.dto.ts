import { IsString, IsNotEmpty, IsDateString, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { CreateSeasonDto } from './create-season.dto';

export class CreateSeriesDto {
  @ApiProperty({ description: 'The title of the series.' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ description: 'A brief description of the series.' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ description: 'The release date of the series.' })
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

  @ApiProperty({ description: 'A list of seasons for the series.' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateSeasonDto)
  seasons: CreateSeasonDto[];
}
