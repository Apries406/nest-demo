// src/interceptors/retry.interceptor.ts
import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { retry, catchError, RetryConfig } from 'rxjs/operators'; // retry：重试；catchError：捕获错误

@Injectable()
export class RetryInterceptor implements NestInterceptor {
  // 构造函数：接收重试次数（默认3次）和重试间隔（默认1000ms）
  constructor(
    private readonly retryCount = 3,
    private readonly delay = 1000,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      // 1. 重试逻辑：失败后重试指定次数，每次间隔指定时间
      retry({
        count: this.retryCount,
        delay: (error, retryCount) => {
          // 只对 5xx 错误（服务器临时错误）重试，4xx 错误（客户端错误）不重试
          if (error.status >= 500) {
            console.log(`接口重试 ${retryCount}/${this.retryCount} 次`);
            return this.delay; // 重试间隔
          }
          // 4xx 错误直接抛出，不重试
          return throwError(() => error);
        },
      } as RetryConfig),
      // 2. 重试失败后，自定义错误格式
      catchError((error) => {
        console.log(`接口重试 ${this.retryCount} 次后仍失败`);
        return throwError(() => ({
          statusCode: error.status,
          message: `接口调用失败（已重试${this.retryCount}次）：${error.message}`,
          timestamp: Date.now(),
        }));
      }),
    );
  }
}
