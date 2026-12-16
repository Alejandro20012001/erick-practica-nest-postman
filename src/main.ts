// src/main.ts
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Prefijo global: todas las rutas quedan bajo /api
  // GET /users  →  GET /api/users
  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Permite que un frontend en otro puerto (React en 5173, Angular en 4200)
  // consuma esta API desde el navegador.
  app.enableCors({
    origin: ['http://localhost:5173', 'http://localhost:4200', 'http://localhost:3001'],
    credentials: true,
  });

  const puerto = process.env.PORT ?? 3000;
  await app.listen(puerto);
  console.log(`🚀 API escuchando en http://localhost:${puerto}/api`);
}
bootstrap();