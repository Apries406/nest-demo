import { Injectable, PipeTransform, ArgumentMetadata } from '@nestjs/common';

@Injectable()
export class ToLowercasePipe implements PipeTransform {
  // 实现 transform 方法，处理参数
  transform(value: string, metadata: ArgumentMetadata): string {
    // metadata：参数元数据
    console.log('参数类型', metadata.type); // 比如 body 是 @Body
    console.log('参数名', metadata.data); // 比如 username 是 @Body('username')

    // 核心逻辑
    return typeof value === 'string' ? value.toLowerCase() : value;
  }
}
