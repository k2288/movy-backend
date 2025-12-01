import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { UserService } from './user.service';
import { ContinueWatching } from './entities/continue-watching.entity';
import { Favorite } from './entities/favorite.entity';
import { ContinueWatchingService } from './continue-watching.service';
import { FavoriteService } from './favorite.service';

@Module({
    imports: [
        TypeOrmModule.forFeature([User, ContinueWatching, Favorite]),
    ],
    providers: [UserService, ContinueWatchingService, FavoriteService],
    exports: [UserService, ContinueWatchingService, FavoriteService],
})
export class UserModule {}
