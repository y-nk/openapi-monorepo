import { randomBytes } from 'node:crypto'
import { UserRepository } from '@acme/models'
import { Serialize } from '@acme/services'
import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common'
import { CreateUserDto, UpdateUserDto, UserDto } from './dto'

@Controller()
export class AppController {
  constructor(private userRepo: UserRepository) {}

  @Get('/')
  @Serialize([UserDto])
  getUsers() {
    return this.userRepo.findAll()
  }

  @Get('/:userId')
  @Serialize(UserDto)
  getUser(@Param('userId') userId: string) {
    return this.userRepo.findById(userId)
  }

  @Post('/')
  @Serialize(UserDto)
  createUser(@Body() { email }: CreateUserDto) {
    return this.userRepo.createUser({
      id: randomBytes(12).toString('hex'),
      email,
    })
  }

  @Put('/:userId')
  @Serialize(UserDto)
  updateUser(@Param('userId') userId: string, @Body() { email }: UpdateUserDto) {
    return this.userRepo.updateUser(userId, { email })
  }
}
