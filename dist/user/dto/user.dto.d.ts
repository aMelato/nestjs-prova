export declare class CreateUserDto {
    email: string;
    password: string;
    name: string;
    profileId: string;
}
declare const UpdateUserDto_base: import("@nestjs/common").Type<Partial<Omit<CreateUserDto, "email">>>;
export declare class UpdateUserDto extends UpdateUserDto_base {
}
declare const ReadUserDto_base: import("@nestjs/common").Type<Omit<CreateUserDto, "password">>;
export declare class ReadUserDto extends ReadUserDto_base {
}
export {};
