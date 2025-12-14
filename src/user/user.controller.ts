import {
  Controller,
  Post,
  Body,
  Inject,
  Get,
  Param,
  NotFoundException,
  Delete,
  Put,
} from '@nestjs/common';
import { User as UserModel, Prisma } from '@prisma/client';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  @Inject()
  private readonly userService: UserService;

  @Post()
  async signupUser(
    @Body() userData: Prisma.UserCreateInput,
  ): Promise<UserModel> {
    return this.userService.createUser(userData);
  }

  @Delete(':id')
  async deleteUser(@Param('id') id: string): Promise<UserModel> {
    const userExists = await this.userService.findUser({ id });
    if (!userExists) throw new NotFoundException('Usuário não encontrado!');
    return this.userService.deleteuser({ id });
  }

  @Get(':id')
  async getUser(@Param('id') id: string): Promise<UserModel> {
    const userExists = await this.userService.findUser({ id });
    if (!userExists) throw new NotFoundException('Usuário não encontrado!');
    return userExists;
  }

  @Put()
  async updateUser(
    @Body() userData: Prisma.UserUpdateInput,
    @Param('id') id: string,
  ): Promise<UserModel> {
    return this.userService.updateUser({ where: { id: id }, data: userData });
  }
}
