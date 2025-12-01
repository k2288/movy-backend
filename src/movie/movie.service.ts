import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movie } from './entities/movie.entity';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

@Injectable()
export class MovieService {
  constructor(
    @InjectRepository(Movie)
    private readonly movieRepository: Repository<Movie>,
  ) {}

  async create(createMovieDto: CreateMovieDto): Promise<Movie> {
    const movie = this.movieRepository.create(createMovieDto);
    return this.movieRepository.save(movie);
  }

  async findAll(query: { search?: string; genre?: string; year?: number; sort?: string; page?: number; limit?: number }): Promise<{ data: Movie[]; total: number }> {
    const { search, genre, year, actor, sort, page = 1, limit = 10 } = query;
    const qb = this.movieRepository.createQueryBuilder('movie');

    if (search) {
      qb.where('movie.title LIKE :search', { search: `%${search}%` });
    }

    if (actor) {
      qb.innerJoin('movie.cast', 'cast')
        .innerJoin('cast.person', 'person')
        .andWhere('person.name LIKE :actor', { actor: `%${actor}%` });
    }

    if (genre) {
      qb.andWhere('movie.genres.name = :genre', { genre });
    }

    if (year) {
      qb.andWhere('YEAR(movie.releaseDate) = :year', { year });
    }

    if (sort) {
      qb.orderBy(`movie.${sort}`, 'ASC');
    }

    qb.skip((page - 1) * limit).take(limit);

    const [data, total] = await qb.getManyAndCount();
    return { data, total };
  }

  async findOne(id: number): Promise<Movie> {
    return this.movieRepository.findOne({ where: { id } });
  }

  async update(id: number, updateMovieDto: UpdateMovieDto): Promise<Movie> {
    await this.movieRepository.update(id, updateMovieDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.movieRepository.delete(id);
  }
}
