import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post } from '@nestjs/common';
import { BlogService } from 'src/blog/blog.service'
import { BlogDto } from 'src/blog/dto/blog.dto'

@Controller('blogs')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  @Get()
  getAll() {
    return this.blogService.getAll();
  }

  @Post()
  create(@Body() dto: BlogDto) {
    return this.blogService.create(dto);
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.blogService.getById(Number(id));
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: BlogDto) {
    return this.blogService.update(Number(id), dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.blogService.delete(Number(id));
  }
}
