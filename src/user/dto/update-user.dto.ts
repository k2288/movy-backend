import { IsEmail, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto {
  @ApiProperty({ description: 'The new username for the user.', required: false })
  @IsOptional()
  @IsString()
  username?: string;

  @ApiProperty({ description: 'The new email address for the user.', required: false })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ description: 'The new refresh token for the user.', required: false })
  @IsOptional()
  @IsString()
  refreshToken?: string;

  @ApiProperty({ description: 'Whether the user is active or not.', required: false })
  @IsOptional()
  isActive?: boolean;
}
