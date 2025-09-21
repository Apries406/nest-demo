import {
  IsEmail,
  IsNumber,
  IsString,
  Min,
  Max,
  IsOptional,
} from 'class-validator';

export class CreateUserDto {
  @IsString({ message: '用户名必须是字符串' })
  username: string;

  @IsEmail({}, { message: '邮箱格式错误' })
  email: string;

  @IsNumber({}, { message: '年龄必须是数字' })
  @Min(18, { message: '年龄不能小于 18' })
  @Max(60, { message: '年龄不能大于 60' })
  age: number;

  @IsOptional() // 可选参数
  @IsString({ message: '备注必须是字符串' }) // 如果传了就必须是字符串
  remark?: string;
}
