import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Habilita CORS para que la app de Android pueda conectarse
  app.enableCors(); 
  await app.listen(3000);
}
bootstrap();