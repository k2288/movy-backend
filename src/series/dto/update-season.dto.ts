import { IsString, IsOptional, IsNumber, IsDateString, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { UpdateEpisodeDto } from './update-episode.dto';

export class UpdateSeasonDto {
  @ApiProperty({ description: 'The title of the season.', required: false })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({ description: 'The season number.', required: false })
  @IsNumber()
  @IsOptional()
  seasonNumber?: number;

  @ApiProperty({ description: 'The release date of the season.', required: false })
  @IsDateString()
  @IsOptional()
  releaseDate?: Date;

  @ApiProperty({ description: 'The path to the poster image for the season.', required: false })
  @IsString()
  @IsOptional()
  posterPath?: string;

  @ApiProperty({ description: 'A list of episodes for the season.', required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateEpisodeDto)
  @IsOptional()
  episodes?: UpdateEpisodeDto[];
}
