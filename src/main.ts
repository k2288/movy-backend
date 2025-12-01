import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { NestExpressApplication } from '@nestjs/platform-express';
import helmet from 'helmet';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import * as fs from 'fs';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import * as cookieParser from 'cookie-parser';
import { I18nService, I18nValidationExceptionFilter, I18nValidationPipe } from 'nestjs-i18n';
import { useContainer } from 'class-validator';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.setGlobalPrefix("/api")

  const config = new DocumentBuilder()
    .setTitle('Movie Streaming API')
    .setDescription('API for a movie and series streaming application.')
    .setVersion('1.0')
    .addTag('Authentication', 'Endpoints for user authentication.')
    .addTag('Admin', 'Endpoints for administrative tasks.')
    .addTag('Public', 'Publicly accessible endpoints.')
    .addBearerAuth()
    .build();

  app.use(cookieParser());
  app.disable('x-powered-by')
  //authorize swagger page
  if (process.env.NODE_ENV === 'production') {
    // authorize(app)
  }

  app.use(helmet({
    hsts: false
  }))

  app.enableVersioning({
    type: VersioningType.URI,
  });

  app.set("trust proxy", true)

  const document = SwaggerModule.createDocument(app, config);
  fs.writeFileSync("./swagger-spec.json", JSON.stringify(document));

  
  app.useGlobalPipes(
    new I18nValidationPipe({
      transform: true,
      validateCustomDecorators: true,
      validationError: { target: false },
    })
  )
  
  // This is important for class-validator to use NestJS's DI container
  useContainer(app.select(AppModule), { fallbackOnErrors: true });

  app.useGlobalFilters(new HttpExceptionFilter());
  SwaggerModule.setup('api', app, document);

  app.enableCors({
    origin: process.env.CORS_ORIGIN,
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
