import { IsString, IsNotEmpty, IsNumber, IsDateString, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { CreateEpisodeDto } from './create-episode.dto';

export class CreateSeasonDto {
  @ApiProperty({ description: 'The title of the season.' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ description: 'The season number.' })
  @IsNumber()
  seasonNumber: number;

  @ApiProperty({ description: 'The release date of the season.' })
  @IsDateString()
  releaseDate: Date;

  @ApiProperty({ description: 'The path to the poster image for the season.' })
  @IsString()
  @IsNotEmpty()
  posterPath: string;

  @ApiProperty({ description: 'A list of episodes for the season.' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateEpisodeDto)
  episodes: CreateEpisodeDto[];
}
