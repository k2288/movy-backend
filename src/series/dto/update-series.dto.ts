import { IsString, IsOptional, IsDateString, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { UpdateSeasonDto } from './update-season.dto';

export class UpdateSeriesDto {
  @ApiProperty({ description: 'The title of the series.', required: false })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({ description: 'A brief description of the series.', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'The release date of the series.', required: false })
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

  @ApiProperty({ description: 'A list of seasons for the series.', required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateSeasonDto)
  @IsOptional()
  seasons?: UpdateSeasonDto[];
}
