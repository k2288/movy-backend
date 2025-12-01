import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContinueWatching } from './entities/continue-watching.entity';
import { User } from './entities/user.entity';
import { Movie } from '../movie/entities/movie.entity';
import { Episode } from '../series/entities/episode.entity';

@Injectable()
export class ContinueWatchingService {
  constructor(
    @InjectRepository(ContinueWatching)
    private readonly continueWatchingRepository: Repository<ContinueWatching>,
  ) {}

  async saveProgress(user: User, movie: Movie, episode: Episode, progress: number): Promise<ContinueWatching> {
    let watchEntry = await this.continueWatchingRepository.findOne({
      where: { user: { id: user.id }, movie: { id: movie?.id }, episode: { id: episode?.id } },
    });

    if (watchEntry) {
      watchEntry.progress = progress;
    } else {
      watchEntry = this.continueWatchingRepository.create({
        user,
        movie,
        episode,
        progress,
      });
    }

    return this.continueWatchingRepository.save(watchEntry);
  }

  async getProgress(user: User): Promise<ContinueWatching[]> {
    return this.continueWatchingRepository.find({
      where: { user: { id: user.id } },
      relations: ['movie', 'episode', 'episode.season', 'episode.season.series'],
    });
  }
}
