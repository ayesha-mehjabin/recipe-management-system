import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../user/user.service';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { MailerService } from '../mailer/mailer.service';
import { Repository } from 'typeorm';
import { User } from '../user/user.entity';
export declare class AuthService {
    private jwtService;
    private usersService;
    private mailerService;
    private userRepo;
    constructor(jwtService: JwtService, usersService: UsersService, mailerService: MailerService, userRepo: Repository<User>);
    signup(dto: SignupDto): Promise<{
        message: string;
    }>;
    verifyOtp(email: string, otp: string): Promise<{
        message: string;
    }>;
    login(dto: LoginDto): Promise<{
        message: string;
        access_token: string;
    }>;
    forgotPassword(dto: ForgotPasswordDto): Promise<{
        resetToken: string;
        note: string;
    }>;
    resetPassword(dto: ResetPasswordDto): Promise<{
        message: string;
    }>;
}
