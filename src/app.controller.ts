import { Controller, Get, HttpStatus } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiResponse } from '@nestjs/swagger';

@Controller({
  version: '1',
})
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiResponse({ 
    status: HttpStatus.OK, 
    description: 'API is running',
    schema: {
      type: 'object',
      properties: {
        message: {
          type: 'string',
          example: 'API is running',
        },
      },
    },
   })
  getCheckApi(): {message: string} {
    return this.appService.getCheckApi();
  }
}
