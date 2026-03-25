import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto, UpdateUserDto } from './dto/user.dto';
export declare class UserService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(data: CreateUserDto): Promise<{
        profile: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
        };
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        profileId: string;
    }>;
    findAll(): Promise<{
        profile: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
        };
        address: {
            number: number;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            street: string;
            city: string;
            state: string;
            zipCode: string;
            userId: string;
        };
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        profileId: string;
    }[]>;
    findOne(id: string): Promise<{
        profile: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
        };
        address: {
            number: number;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            street: string;
            city: string;
            state: string;
            zipCode: string;
            userId: string;
        };
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        profileId: string;
    }>;
    update(id: string, data: UpdateUserDto): Promise<{
        profile: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
        };
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        profileId: string;
    }>;
    remove(id: string): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        password: string;
        profileId: string;
    }>;
}
