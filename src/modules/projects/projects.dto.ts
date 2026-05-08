import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class ProjectRequestDto {
  @ApiProperty({ description: 'Project name' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ description: 'Project description', required: false })
  @IsString()
  description?: string;
}

export class ProjectListItemDTO {
  @ApiProperty() id!: string;
  @ApiProperty() name!: string;
  @ApiProperty() description?: string;
  @ApiProperty({ format: 'date-time' }) createdAt!: Date;
  @ApiProperty({ format: 'date-time', required: false }) updatedAt?: Date;
}
