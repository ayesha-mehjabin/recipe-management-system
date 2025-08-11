import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';  // Import NestExpressApplication

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);  // Use NestExpressApplication

  // Serve static files from the 'recipe-images' folder
  app.useStaticAssets(join(__dirname, '..', 'recipe-images'), { prefix: '/recipe-images' });  // Static files path

  // Enable CORS to allow frontend requests
  app.enableCors({
    origin: 'http://localhost:3000',  // Frontend URL (Next.js running here)
    methods: 'GET,POST,PUT,DELETE',  // Allowed methods
    allowedHeaders: 'Content-Type, Authorization',  // Allowed headers
  });

  await app.listen(3001); // Backend running on port 3001
}

bootstrap();
