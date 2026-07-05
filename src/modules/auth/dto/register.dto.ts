import { IsString, MinLength, MaxLength, IsEmail, Min, IsOptional, IsEnum } from 'class-validator';
import { Role } from 'generated/prisma/enums';
export class RegisterDto {
    @IsString()
    @MinLength(2)
    @MaxLength(30)    
    firstname: string;
    @IsString()
    @MinLength(2)
    @MaxLength(30)
    lastname: string;
    @IsEmail()
    email: string;
    @IsString()
    @MinLength(10)
    @MaxLength(13)
    @IsOptional()
    phone: string;
    @IsString()
    @MinLength(6)
    @MaxLength(20)
    password: string;
    @IsOptional()
    @IsEnum(Role)
    role?: Role;

}