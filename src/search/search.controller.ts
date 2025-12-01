import { Controller, Get, Query } from '@nestjs/common';
import { MovieService } from '../movie/movie.service';
import { SeriesService } from '../series/series.service';
import { ApiTags, ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';

@ApiTags('Search')
@Controller('search')
export class SearchController {
  constructor(
    private readonly movieService: MovieService,
    private readonly seriesService: SeriesService,
  ) {}

  @ApiOperation({ summary: 'Search for movies and series' })
  @ApiQuery({ name: 'query', required: true, type: String })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Return search results.' })
  @Get()
  async search(
    @Query('query') query: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    const [movies, series] = await Promise.all([
      this.movieService.findAll({ search: query, page, limit }),
      this.seriesService.findAll({ search: query, page, limit }),
    ]);

    return { movies, series };
  }
}
