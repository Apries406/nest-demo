import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ValidationPipe,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Post()
  create(
    @Body(
      new ValidationPipe({
        whitelist: true, // 只允许 dto 中定义的属性(多传被过滤)
        forbidNonWhitelisted: true, // 禁止非 dto 中定义的属性，多传报错
        transform: true, // 自动转换参数类型，参数转换成 DTO 的实例而不是普通对象
        disableErrorMessages: false, // 是否隐藏错误信息(生产环境可设为 true, 避免泄露规则)
      }),
    )
    createUserDto: CreateUserDto,
  ) {
    // 能走到这里代表参数已经通过所有验证
    return {
      message: '创建用户成功',
      success: true,
      data: createUserDto,
    };
  }
}
