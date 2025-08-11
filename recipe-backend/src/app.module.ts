import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { User } from './user/user.entity'; 
import { MailerModule } from './mailer/mailer.module';
import { RecipeModule } from './recipe/recipe.module';
import { IngredientsModule } from './ingredients/ingredients.module';
import { RecipeIngredientsModule } from './recipe-ingredients/recipe-ingredients.module';
import { NutritionModule } from './nutrition/nutrition.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'a2468m8642t',
      database: 'recipe_database_final',
      autoLoadEntities: true,
      synchronize: true,
      
    }),
    AuthModule,
    UserModule,
    MailerModule,
    RecipeModule,
    IngredientsModule,
    RecipeIngredientsModule,
    NutritionModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
