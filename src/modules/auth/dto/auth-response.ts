import { UserResponseDto } from "./user-respomse";

export class AuthResponseDto {
    user: UserResponseDto;
    accessToken: string;
    refreshToken: string;
}