import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AcceptLanguageResolver, I18nModule } from 'nestjs-i18n';
import * as path from 'path';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { CacheModule, CacheStore } from '@nestjs/cache-manager';
import { redisStore } from 'cache-manager-redis-yet';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerStorageRedisService } from 'nestjs-throttler-storage-redis';
import { BullModule } from '@nestjs/bull';
import { ScheduleModule } from '@nestjs/schedule';
import { UserModule } from './user/user.module';
import { MovieModule } from './movie/movie.module';
import { SeriesModule } from './series/series.module';
import { GenreModule } from './genre/genre.module';
import { AuthModule } from './auth/auth.module';
import { AdminModule } from './admin/admin.module';
import { PublicModule } from './public/public.module';

@Module({
  imports: [
    I18nModule.forRoot({
      fallbackLanguage: 'fa',
      loaderOptions: {
        path: path.join(__dirname, '/i18n/'),
        watch: true,
      },
      resolvers: [new AcceptLanguageResolver()],

    }),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env`
    }),
    // ThrottlerModule.forRoot({
    //   storage: new ThrottlerStorageRedisService({
    //     host: process.env.REDIS_HOST,
    //     port: +process.env.REDIS_PORT,
    //     password: process.env.REDIS_PASSWORD,
    //     db:8
    //   }),
    //   throttlers: [{
    //     ttl: +process.env.THROTTLE_TTL,//miliseconds
    //     limit: +process.env.THROTTLE_LIMIT,

    //   }]
    // }),
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'mysql',
        keepConnectionAlive: true,
        host: process.env.DB_HOST,
        port: +process.env.DB_PORT,
        username: process.env.DB_USERNAME,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_DATABASE,
        entities: [],
        logging: process.env.DB_LOGGING === 'true',
        autoLoadEntities: true,
        synchronize: process.env.DB_SYNCRONIZE === 'true',
        maxQueryExecutionTime: +process.env.DB_MAX_QUERY_EXECUTATION_TIME,
        extra: {
          connectionLimit: +process.env.DB_CONNECTION_LIMIT || 1000,
        },
        migrations: [__dirname + '/migrations/**/*{.ts,.js}'],
        cache: {
          type: "redis",
          options: {
            socket: {
              host: process.env.REDIS_HOST,
              port: +process.env.REDIS_PORT,
            },
            password: process.env.REDIS_PASSWORD,
          },
          duration: 300000 // 5 minutes
        },
      }),
    }),
    CacheModule.registerAsync({
      isGlobal: true,
      useFactory: async () => {
        const store = await redisStore({
          socket: {
            host: process.env.REDIS_HOST,
            port: +process.env.REDIS_PORT,
          },
          database: +process.env.REDIS_DB,
          password: process.env.REDIS_PASSWORD
        });

        return {
          store: store as unknown as CacheStore,
          ttl: 0
        };
      },
    }),
    BullModule.forRoot({
      redis: {
        host: process.env.REDIS_HOST,
        port: +process.env.REDIS_PORT,
        password: process.env.REDIS_PASSWORD
      },
    }),
    ScheduleModule.forRoot(),
    UserModule,
    MovieModule,
    SeriesModule,
    GenreModule,
    AuthModule,
    AdminModule,
    PublicModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    // {
    //   provide: APP_GUARD,
    //   useClass: ThrottlerGuard
    // }
  ],
})
export class AppModule { }
