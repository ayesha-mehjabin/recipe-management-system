export class ResetPasswordDto {
    token: string; // token sent via email
    newPassword: string;
    confirmPassword: string;
  }
  