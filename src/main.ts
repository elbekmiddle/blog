import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import process from 'process'

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix(process.env.GLOBAL_PREFIX || 'api/v2');
  await app.listen(3000);
}
bootstrap();
