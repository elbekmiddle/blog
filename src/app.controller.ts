import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import {  BlogService } from './blog/blog.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService, readonly blogService: BlogService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('api/v1/blog')
  getBlogData() {
    return this.blogService.getBlogData();
  }
}
