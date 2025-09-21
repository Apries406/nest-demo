import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';

// 定义响应的统一接口
interface Response<T> {
  success: boolean;
  data: T;
  timestamp: number;
}

@Injectable()
export class TransformResponseInterceptor<T>
  implements NestInterceptor<T, Response<T>>
{
  // intercept 方法: 核心逻辑
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<Response<T>> | Promise<Observable<Response<T>>> {
    // 1. 调用 next.handle() 触发接口执行，拿到接口返回的 Observable 流
    return next.handle().pipe(
      // 2. 用 map 操作符修改流里的数据
      map((data) => ({
        success: true, // 固定返回 success: true，失败的情况交给 Filter 处理
        data, // 原始数据
        timestamp: Date.now(), // 加个时间戳
      })),
    );
  }
}
