import {
  Injectable,
  PipeTransform,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';

@Injectable()
export class ValidatePhonePipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    // 1. 先判断是不是字符串（手机号可能带区号，但这里简化为11位数字字符串）
    if (typeof value !== 'string') {
      throw new BadRequestException('手机号必须是字符串');
    }

    // 2. 用正则验证是否是 11 位数字
    const phoneReg = /^1[3-9]\d{9}$/;
    if (!phoneReg.test(value)) {
      throw new BadRequestException('手机号格式不正确（必须是11位有效数字）');
    }

    // 3. 验证通过，返回原 value（或加工后的值）
    return value;
  }
}
