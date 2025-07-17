import { zodDto } from '@acme/services'
import { createUserSchema, updateUserSchema, userSchema } from '@acme/validators'

export class CreateUserDto extends zodDto(createUserSchema) {}

export class UpdateUserDto extends zodDto(updateUserSchema) {}

export class UserDto extends zodDto(userSchema) {}
