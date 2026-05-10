import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { GlobalExceptionFilter } from './common/filters/http-exception.filter';
import { WinstonLoggerService } from './common/logger/winston.logger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');

  // Inject hardened production layer middleware
  app.useGlobalFilters(new GlobalExceptionFilter());
  app.useLogger(new WinstonLoggerService());

  const config = new DocumentBuilder()
    .setTitle('SportzFlex Monorepo API')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  await app.listen(3000);
  console.log('🚀 Backend ready on port 3000');
}
bootstrap();
