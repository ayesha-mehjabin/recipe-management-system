import { Injectable } from '@nestjs/common';
import { MailerService as NestMailerService } from '@nestjs-modules/mailer';

@Injectable()
export class MailerService {
  constructor(private readonly mailerService: NestMailerService) {}

  async sendOtpEmail(to: string, otp: string) {
    await this.mailerService.sendMail({
      to,
      subject: 'Your OTP Code',
      text: `Your verification OTP is: ${otp}`,
      html: `<p>Your verification OTP is: <b>${otp}</b></p>`,
    });
  }

  async sendVerificationEmail(to: string, token: string) {
    await this.mailerService.sendMail({
      to,
      subject: 'Verify your email',
      text: `Your verification token is: ${token}`,
      html: `<p>Your verification token is: <b>${token}</b></p>`,
    });
  }
}
