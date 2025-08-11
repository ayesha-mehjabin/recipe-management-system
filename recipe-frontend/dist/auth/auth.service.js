"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcrypt");
const user_service_1 = require("../user/user.service");
const mailer_service_1 = require("../mailer/mailer.service");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../user/user.entity");
let AuthService = class AuthService {
    jwtService;
    usersService;
    mailerService;
    userRepo;
    constructor(jwtService, usersService, mailerService, userRepo) {
        this.jwtService = jwtService;
        this.usersService = usersService;
        this.mailerService = mailerService;
        this.userRepo = userRepo;
    }
    async signup(dto) {
        if (dto.password !== dto.confirmPassword) {
            throw new common_1.BadRequestException('Passwords do not match');
        }
        const existingUser = await this.usersService.findByEmail(dto.email);
        if (existingUser) {
            throw new common_1.BadRequestException('Email already exists');
        }
        const hashedPassword = await bcrypt.hash(dto.password, 10);
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
        const user = await this.usersService.create({
            ...dto,
            password: hashedPassword,
            isVerified: false,
            otp,
            otpExpiresAt,
        });
        await this.mailerService.sendOtpEmail(user.email, otp);
        return {
            message: 'Signup successful. Check your email for OTP.',
        };
    }
    async verifyOtp(email, otp) {
        const user = await this.userRepo.findOne({ where: { email } });
        console.log({ user });
        if (!user) {
            throw new common_1.BadRequestException('User not found');
        }
        const providedOtp = otp.trim();
        console.log({ stored: user.otp, provided: providedOtp });
        if (user.otp !== providedOtp) {
            throw new common_1.BadRequestException('Invalid OTP');
        }
        if (!user.otpExpiresAt || user.otpExpiresAt < new Date()) {
            throw new common_1.BadRequestException('OTP expired');
        }
        user.isVerified = true;
        user.otp = null;
        user.otpExpiresAt = null;
        await this.userRepo.save(user);
        return { message: 'Email verified successfully' };
    }
    async login(dto) {
        const user = await this.usersService.findByEmail(dto.email);
        if (!user) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        if (!user.isVerified) {
            throw new common_1.UnauthorizedException('Please verify your email first.');
        }
        const passwordMatch = await bcrypt.compare(dto.password, user.password);
        if (!passwordMatch) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const token = this.jwtService.sign({
            sub: user.id,
            email: user.email,
            roles: user.roles,
        });
        return {
            message: 'Login successful',
            access_token: token,
        };
    }
    async forgotPassword(dto) {
        const user = await this.usersService.findByEmail(dto.email);
        if (!user) {
            throw new common_1.BadRequestException('User not found');
        }
        const token = this.jwtService.sign({ sub: user.id, email: user.email }, { expiresIn: '1h' });
        return {
            resetToken: token,
            note: 'Send this token in reset-password API with new password',
        };
    }
    async resetPassword(dto) {
        if (dto.newPassword !== dto.confirmPassword) {
            throw new common_1.BadRequestException('Passwords do not match');
        }
        let payload;
        try {
            payload = this.jwtService.verify(dto.token);
        }
        catch (err) {
            throw new common_1.BadRequestException('Invalid or expired token');
        }
        const user = await this.usersService.findById(payload.sub);
        if (!user)
            throw new common_1.BadRequestException('User not found');
        const hashedPassword = await bcrypt.hash(dto.newPassword, 10);
        await this.usersService.updatePassword(user.id, hashedPassword);
        return { message: 'Password reset successful' };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        user_service_1.UsersService,
        mailer_service_1.MailerService,
        typeorm_2.Repository])
], AuthService);
//# sourceMappingURL=auth.service.js.map