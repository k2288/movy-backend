import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Favorite } from './entities/favorite.entity';
import { User } from './entities/user.entity';
import { Movie } from '../movie/entities/movie.entity';
import { Series } from '../series/entities/series.entity';

@Injectable()
export class FavoriteService {
  constructor(
    @InjectRepository(Favorite)
    private readonly favoriteRepository: Repository<Favorite>,
  ) {}

  async addFavorite(user: User, movie: Movie, series: Series): Promise<Favorite> {
    const favorite = this.favoriteRepository.create({
      user,
      movie,
      series,
    });
    return this.favoriteRepository.save(favorite);
  }

  async removeFavorite(id: number): Promise<void> {
    await this.favoriteRepository.delete(id);
  }

  async getFavorites(user: User): Promise<Favorite[]> {
    return this.favoriteRepository.find({
      where: { user: { id: user.id } },
      relations: ['movie', 'series'],
    });
  }
}
