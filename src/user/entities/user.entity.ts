import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ContinueWatching } from './continue-watching.entity';
import { Favorite } from './favorite.entity';
import { ApiProperty } from '@nestjs/swagger';

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
}

@Entity('users')
export class User {
  @ApiProperty({ description: 'The unique identifier for the user.' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'The username of the user.' })
  @Column({ unique: true })
  username: string;

  @ApiProperty({ description: 'The email address of the user.' })
  @Column({ unique: true })
  email: string;

  @ApiProperty({ description: 'The hashed password of the user.' })
  @Column()
  password: string;

  @ApiProperty({ description: 'The role of the user (e.g., admin, user).', enum: UserRole })
  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  role: UserRole;

  @ApiProperty({ description: 'The refresh token for the user.' })
  @Column({ nullable: true })
  refreshToken: string;

  @ApiProperty({ description: 'The list of items the user is currently watching.' })
  @OneToMany(() => ContinueWatching, continueWatching => continueWatching.user)
  continueWatching: ContinueWatching[];

  @ApiProperty({ description: 'The list of the user\'s favorite items.' })
  @OneToMany(() => Favorite, favorite => favorite.user)
  favorites: Favorite[];

  @ApiProperty({ description: 'The timestamp of when the user was created.' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'The timestamp of when the user was last updated.' })
  @UpdateDateColumn()
  updatedAt: Date;

  @ApiProperty({ description: 'Whether the user is active or not.' })
  @Column({ default: true })
  isActive: boolean;
}
