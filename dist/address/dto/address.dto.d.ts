export declare class CreateAddressDto {
    street: string;
    number: number;
    city: string;
    state: string;
    zipCode: string;
    userId: string;
}
declare const UpdateAddressDto_base: import("@nestjs/common").Type<Partial<CreateAddressDto>>;
export declare class UpdateAddressDto extends UpdateAddressDto_base {
}
export {};
