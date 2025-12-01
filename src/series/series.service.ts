import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Series } from './entities/series.entity';
import { CreateSeriesDto } from './dto/create-series.dto';
import { UpdateSeriesDto } from './dto/update-series.dto';
import { Episode } from './entities/episode.entity';

@Injectable()
export class SeriesService {
  constructor(
    @InjectRepository(Series)
    private readonly seriesRepository: Repository<Series>,
    @InjectRepository(Episode)
    private readonly episodeRepository: Repository<Episode>,
  ) {}

  async create(createSeriesDto: CreateSeriesDto): Promise<Series> {
    const series = this.seriesRepository.create(createSeriesDto);
    return this.seriesRepository.save(series);
  }

  async findAll(query: { search?: string; genre?: string; year?: number; sort?: string; page?: number; limit?: number }): Promise<{ data: Series[]; total: number }> {
    const { search, genre, year, actor, sort, page = 1, limit = 10 } = query;
    const qb = this.seriesRepository.createQueryBuilder('series');

    if (search) {
      qb.where('series.title LIKE :search', { search: `%${search}%` });
    }

    if (actor) {
      qb.innerJoin('series.cast', 'cast')
        .innerJoin('cast.person', 'person')
        .andWhere('person.name LIKE :actor', { actor: `%${actor}%` });
    }

    if (genre) {
      qb.andWhere('series.genres.name = :genre', { genre });
    }

    if (year) {
      qb.andWhere('YEAR(series.releaseDate) = :year', { year });
    }

    if (sort) {
      qb.orderBy(`series.${sort}`, 'ASC');
    }

    qb.leftJoinAndSelect('series.seasons', 'seasons')
      .leftJoinAndSelect('seasons.episodes', 'episodes')
      .skip((page - 1) * limit)
      .take(limit);

    const [data, total] = await qb.getManyAndCount();
    return { data, total };
  }

  async findOne(id: number): Promise<Series> {
    return this.seriesRepository.findOne({ where: { id }, relations: ['seasons', 'seasons.episodes'] });
  }

  async update(id: number, updateSeriesDto: UpdateSeriesDto): Promise<Series> {
    await this.seriesRepository.update(id, updateSeriesDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.seriesRepository.delete(id);
  }

  async findEpisode(id: number): Promise<Episode> {
    return this.episodeRepository.findOne({ where: { id } });
  }
}
