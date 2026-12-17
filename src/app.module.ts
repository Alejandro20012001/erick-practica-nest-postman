// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoriesModule } from './categories/categories.module';
import { PostsModule } from './posts/posts.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    // isGlobal: true evita tener que importar ConfigModule en cada módulo.
    ConfigModule.forRoot({ isGlobal: true }),

    // forRootAsync + ConfigService en vez de leer process.env directamente:
    // así la configuración se resuelve DESPUÉS de que ConfigModule cargó el
    // .env, y no dependemos del orden en que Node evalúa los módulos.
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres' as const,
        host: config.get<string>('DB_HOST', 'localhost'),
        port: parseInt(config.get<string>('DB_PORT', '5432'), 10),
        username: config.get<string>('DB_USER'),
        password: config.get<string>('DB_PASS'),
        database: config.get<string>('DB_NAME'),

        // Carga automáticamente toda clase marcada con @Entity() que esté
        // registrada con TypeOrmModule.forFeature() en algún módulo.
        autoLoadEntities: true,

        // Crea y modifica las tablas según las entidades. En producción
        // esto se apaga y se usan migraciones (página 14).
        synchronize: config.get<string>('DB_SYNCHRONIZE') === 'true',

        // ⚠️ SSL solo si la variable lo pide. Ver la nota de abajo.
        ssl: config.get<string>('DB_SSL') === 'true'
          ? { rejectUnauthorized: false }
          : false,
      }),
    }),

    UsersModule,
    CategoriesModule,
    PostsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}