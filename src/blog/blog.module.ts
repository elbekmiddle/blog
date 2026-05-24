import { Module } from '@nestjs/common';
import { BlogService } from 'src/blog/blog.service'
import { BlogController } from './blog.controller';

@Module({
  controllers: [BlogController],
  providers: [BlogService],
  exports: [BlogService],
})
export class BlogModule {}