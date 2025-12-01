import { Controller, Get, Param, Query, ParseIntPipe, UseGuards, Post, Body, Patch, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { SeriesService } from './series.service';
import { Series } from './entities/series.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../user/entities/user.entity';
import { CreateSeriesDto } from './dto/create-series.dto';
import { UpdateSeriesDto } from './dto/update-series.dto';

@ApiTags('Series')
@Controller('series')
export class SeriesController {
  constructor(private readonly seriesService: SeriesService) {}

  @Get()
  @ApiOperation({ summary: 'Get a list of series' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Items per page' })
  @ApiQuery({ name: 'search', required: false, type: String, description: 'Search by title' })
  @ApiQuery({ name: 'genre', required: false, type: Number, description: 'Filter by genre' })
  @ApiQuery({ name: 'year', required: false, type: Number, description: 'Filter by year' })
  @ApiQuery({ name: 'sortBy', required: false, enum: ['popularity', 'voteAverage', 'firstAirDate'], description: 'Sort by' })
  @ApiQuery({ name: 'sortOrder', required: false, enum: ['asc', 'desc'], description: 'Sort order' })
  @ApiResponse({ status: 200, description: 'A list of series' })
  async findAll(@Query() query: any): Promise<{ data: Series[]; total: number }> {
    return this.seriesService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get series details' })
  @ApiParam({ name: 'id', description: 'Series ID', type: Number })
  @ApiResponse({ status: 200, description: 'Series details' })
  @ApiResponse({ status: 404, description: 'Series not found' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Series> {
    return this.seriesService.findOne(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Post()
  @ApiOperation({ summary: 'Create a new series' })
  @ApiResponse({ status: 201, description: 'The series has been successfully created.' })
  async create(@Body() createSeriesDto: CreateSeriesDto) {
    return this.seriesService.create(createSeriesDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Patch(':id')
  @ApiOperation({ summary: 'Update a series' })
  @ApiResponse({ status: 200, description: 'The series has been successfully updated.' })
  async update(@Param('id') id: number, @Body() updateSeriesDto: UpdateSeriesDto) {
    return this.seriesService.update(id, updateSeriesDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a series' })
  @ApiResponse({ status: 204, description: 'The series has been successfully deleted.' })
  async remove(@Param('id') id: number) {
    return this.seriesService.remove(id);
  }
} 