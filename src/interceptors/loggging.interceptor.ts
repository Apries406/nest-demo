import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators'; // RxJS 操作符：执行副作用（比如打印日志）

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // 1. 接口执行前：记录开始时间和请求信息
    const now = Date.now();
    const request = context.switchToHttp().getRequest();
    const url = request.url; // 请求URL
    const method = request.method; // 请求方法（GET/POST）

    // 2. 调用 next.handle() 触发接口执行，用 tap 操作符在执行后打印日志
    return next.handle().pipe(
      tap(() => {
        // 3. 接口执行后：计算耗时并打印
        const duration = Date.now() - now;
        console.log(`[接口耗时] ${method} ${url}：${duration}ms`);
        // 输出示例：[接口耗时] GET /user/profile：12ms
      }),
    );
  }
}
