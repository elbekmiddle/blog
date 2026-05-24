import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { BlogDto } from 'src/blog/dto/blog.dto'

@Controller('blogs')
export class BlogController {

	blogs: BlogDto[] = [];

		constructor() {
			this.blogs = [
  {
    id: 1,
    title: "First Blog",
		excerpt: "This is the excerpt of the first blog",
    desc: "This is the content of the first blog",
  },
  {
    id: 2,
    title: "Second Blog",
		excerpt: "This is the excerpt of the second blog",
    desc: "This is the content of the second blog",
  },
  {
    id: 3,
    title: "Third Blog",
		excerpt: "This is the excerpt of the third blog",
    desc: "This is the content of the third blog",
  },
];
		}

	@HttpCode(200)
	@Get()
	async getAllBlog() {
		return this.blogs
	}

	@HttpCode(201)
	@Post()
	async create(@Body() dto: BlogDto) {
		const data: BlogDto = {
			...dto,
			id: new Date().getTime(),
		}
		return [this.blogs, data]
	}
}
