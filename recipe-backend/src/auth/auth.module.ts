import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { MailerService } from '../mailer/mailer.service';
import { MailerModule } from '@nestjs-modules/mailer';
import { JwtModule } from '@nestjs/jwt';
import { UsersService } from '../user/user.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../user/user.entity';
import { AuthController } from './auth.controller'; 

@Module({
  imports: [
    MailerModule.forRoot({
      transport: {
        host: 'smtp.gmail.com',
        port: 587,
        auth: {
          user: 'ayeshatonim2001@gmail.com',
          //pass: 'qcaanzirdqeflixf',
          pass: 'wxiajvxxfzfhcend',
        },
      },
    }),
    TypeOrmModule.forFeature([User]),
    JwtModule.register({
      secret: 'ieokmsolkgjpors;klkjfpeeert',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [AuthController], 
  providers: [AuthService, UsersService, MailerService],
})
export class AuthModule {}
