import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { BlogService } from 'src/blog/blog.service'
import { BlogDto } from 'src/blog/dto/blog.dto'

@Controller('blogs')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  @Get()
  @UsePipes(ValidationPipe)
  getAll() {
    return this.blogService.getAll();
  }

  @Post()
  @UsePipes(ValidationPipe)
  create(@Body() dto: BlogDto) {
    return this.blogService.create(dto);
  }

  @Get(':id')
  @UsePipes(ValidationPipe)
  getById(@Param('id') id: string) {
    return this.blogService.getById(String(id));
  }

  @Patch(':id')
  @UsePipes(ValidationPipe)
  update(@Param('id') id: string, @Body() dto: BlogDto) {
    return this.blogService.update(String(id), dto);
  }

  @Delete(':id')
  @UsePipes(ValidationPipe)
  delete(@Param('id') id: string) {
    return this.blogService.delete(String(id));
  }
}
