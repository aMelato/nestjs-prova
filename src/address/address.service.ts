import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAddressDto, UpdateAddressDto } from './dto/address.dto';

@Injectable()
export class AddressService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateAddressDto) {
    return this.prisma.address.create({ data, include: { user: true } });
  }

  async findAll() {
    return this.prisma.address.findMany({ include: { user: true } });
  }

  async findOne(id: string) {
    const address = await this.prisma.address.findUnique({
      where: { id },
      include: { user: true },
    });
    if (!address) throw new NotFoundException(`Endereço com ID ${id} não encontrado`);
    return address;
  }

  async update(id: string, data: UpdateAddressDto) {
    await this.findOne(id);
    return this.prisma.address.update({ where: { id }, data, include: { user: true } });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.address.delete({ where: { id } });
  }
}
