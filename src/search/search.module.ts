import { Module } from '@nestjs/common';
import { SearchController } from './search.controller';
import { MovieModule } from '../movie/movie.module';
import { SeriesModule } from '../series/series.module';

@Module({
  imports: [MovieModule, SeriesModule],
  controllers: [SearchController],
})
export class SearchModule {}
