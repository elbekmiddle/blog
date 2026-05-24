import { Body, Injectable, Param } from '@nestjs/common';
import { BlogDto } from 'src/blog/dto/blog.dto'

@Injectable()
export class BlogService {
  blogs: BlogDto[] = [];

  constructor() {
    this.blogs = [
      {
        id: 1,
        title: "First Blog",
        excerpt: "This is the excerpt",
        desc: "This is the content",
      },
      {
        id: 2,
        title: "Second Blog",
        excerpt: "This is the excerpt",
        desc: "This is the content",
      },
      {
        id: 3,
        title: "Third Blog",
        excerpt: "This is the excerpt",
        desc: "This is the content",
      },
    ];
  }

  async getAll() {
    return this.blogs;
  }

  async create(dto: BlogDto) {
    const data: BlogDto = {
      ...dto,
      id: Date.now(),
    };

    this.blogs.push(data);
    return data;
  }

  async getById(id: number) {
    return this.blogs.find(item => item.id === id);
  }

  async update(id: number, dto: BlogDto) {
    const index = this.blogs.findIndex(item => item.id === id);

    if (index === -1) {
      return null;
    }

    this.blogs[index] = {
      ...this.blogs[index],
      ...dto,
    };

    return this.blogs[index];
  }

  async delete(id: number) {
    this.blogs = this.blogs.filter(item => item.id !== id);
    return true;
  }
}