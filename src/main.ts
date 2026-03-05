import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as express from 'express'; // Importante

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Estas dos líneas aseguran que NestJS lea el Body de Postman
  app.use(express.json()); 
  app.use(express.urlencoded({ extended: true }));
  
  app.enableCors();
  await app.listen(3000, '0.0.0.0');
}
bootstrap();