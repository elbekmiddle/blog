import { Injectable } from '@nestjs/common';
import process from 'process'

@Injectable()
export class AppService {
  getHello(): string {
    const date = new Date();
    const path = process.cwd();
    return `Hello World! your date is ${date.toDateString()} and your path is ${path}`;
  }
}
