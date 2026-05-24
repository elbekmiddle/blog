import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    const date = new Date();
    return `Hello World! your date is ${date.toDateString()}`;
  }
}
