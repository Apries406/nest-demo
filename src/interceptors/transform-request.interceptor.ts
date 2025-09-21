import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class TransformRequestInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // 1. 拿到请求对象，修改请求体参数
    const request = context.switchToHttp().getRequest();

    // 如果是 POST/PUT 请求，修改请求体
    if (['POST', 'PUT'].includes(request.method) && request.body) {
      // 自动加 createTime 字段（如果没有）
      if (!request.body.createTime) {
        request.body.createTime = Date.now();
      }
      // 自动给姓名去空格
      if (request.body.name) {
        request.body.name = request.body.name.trim();
      }
    }

    // 2. 执行接口（此时请求体已经被修改）
    return next.handle();
  }
}
