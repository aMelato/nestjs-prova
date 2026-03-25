import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto, UpdateUserDto } from './dto/user.dto';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateUserDto) {
    const { password, ...rest } = await this.prisma.user.create({
      data,
      include: { profile: true },
    });
    return rest;
  }

  async findAll() {
    const users = await this.prisma.user.findMany({
      include: { profile: true, address: true },
    });
    return users.map(({ password, ...rest }) => rest);
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { profile: true, address: true },
    });
    if (!user) throw new NotFoundException(`Usuário com ID ${id} não encontrado`);
    const { password, ...rest } = user;
    return rest;
  }

  async update(id: string, data: UpdateUserDto) {
    await this.findOne(id);
    const { password, ...rest } = await this.prisma.user.update({
      where: { id },
      data,
      include: { profile: true },
    });
    return rest;
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.user.delete({ where: { id } });
  }
}
