import { MailerService as NestMailerService } from '@nestjs-modules/mailer';
export declare class MailerService {
    private readonly mailerService;
    constructor(mailerService: NestMailerService);
    sendOtpEmail(to: string, otp: string): Promise<void>;
    sendVerificationEmail(to: string, token: string): Promise<void>;
}
