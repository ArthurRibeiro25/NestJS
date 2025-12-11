import { Controller, Post, Body, Inject } from '@nestjs/common';
import { User as UserModel, Prisma } from 'prisma/generated/client';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  @Inject()
  private readonly userService: UserService;

  @Post('signup')
  async signupUser(
    @Body() userData: Prisma.UserCreateInput,
  ): Promise<UserModel> {
    return this.userService.createUser(userData);
  }
}
