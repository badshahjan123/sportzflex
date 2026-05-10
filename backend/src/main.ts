// ============================================
// SportzFlex Backend - Main Entry Point
// ============================================

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import compression from 'compression';
import { AppModule } from './app.module';
import { WinstonLoggerService } from './common/logger/winston.logger';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  const configService = app.get(ConfigService);
  const logger = app.get(WinstonLoggerService);
  app.useLogger(logger);

  // ---- Global Prefix ----
  app.setGlobalPrefix('api');

  // ---- Security ----
  app.use(helmet());
  app.use(compression());

  // ---- CORS ----
  app.enableCors({
    origin: configService.get<string>('CORS_ORIGIN', '*'),
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // ---- Global Validation Pipe ----
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // ---- Swagger Documentation ----
  const swaggerConfig = new DocumentBuilder()
    .setTitle('SportzFlex API')
    .setDescription(
      'API documentation for SportzFlex - Live Sports Streaming & Fan Engagement Platform',
    )
    .setVersion('1.0.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .addTag('Auth', 'Authentication endpoints')
    .addTag('Users', 'User management endpoints')
    .addTag('Matches', 'Match management endpoints')
    .addTag('Streams', 'Stream management endpoints')
    .addTag('Chat', 'Chat message endpoints')
    .addTag('Rooms', 'Squad room endpoints')
    .addTag('Reactions', 'Reaction endpoints')
    .addTag('Notifications', 'Notification endpoints')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document);

  // ---- Start Server ----
  const port = configService.get<number>('PORT', 3000);
  await app.listen(port);

  logger.log(`🚀 SportzFlex API running on http://localhost:${port}`);
  logger.log(`📚 Swagger docs at http://localhost:${port}/docs`);
}

bootstrap();
