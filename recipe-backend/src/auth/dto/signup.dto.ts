import {
    IsString,
    IsNotEmpty,
    IsEmail,
    MinLength,
    Matches,
    IsArray,
    ArrayNotEmpty,
    IsBoolean,
  } from 'class-validator';
  
  export class SignupDto {
    @IsString()
    @IsNotEmpty({ message: 'First Name is reuired' })
    firstName: string;
  
    @IsString()
    @IsNotEmpty({ message: 'Last Name is required' })
    lastName: string;
  
    @IsEmail({}, { message: 'Invalid email address' })
    email: string;
  
    @IsString()
    @IsNotEmpty({ message: 'phone is required' })
    phone: string;
  
    @MinLength(8, { message: 'Password must be at least 8 charachters' })
    @Matches(/^(?=.*[A-Z])(?=.*\d).+$/, {
      message:
        'Password must contain at least one uppercase letter and one number',
    })
    password: string;
  
    @IsString()
    @IsNotEmpty({ message: 'Confirm Password is required' })
    confirmPassword: string;
  
    @IsArray({ message: 'Roles must be an array of strings' })
    @ArrayNotEmpty({ message: 'At least one role is required' })
    roles: string[];
  
    @IsBoolean({ message: 'You must agree to terms' })
    agreeToTerms: boolean;
  }
  