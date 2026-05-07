import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getCheckApi(): {message: string} {
    return { message: 'API is running' };
  }
}
