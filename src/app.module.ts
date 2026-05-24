import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BlogModule } from './blog/blog.module';
import { MongooseModule } from '@nestjs/mongoose'
import process from 'process'

@Module({
  imports: [ MongooseModule.forRoot('mongodb://localhost/nest-blog'), BlogModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {} 
