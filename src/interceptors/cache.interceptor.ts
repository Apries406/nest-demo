import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';

// 内存缓存（实际项目用 Redis，这里简化）
const cacheStore = new Map<string, { data: any; expireTime: number }>();

@Injectable()
export class CacheInterceptor implements NestInterceptor {
  // 构造函数：接收缓存时间（默认10000ms=10秒）
  constructor(private readonly ttl = 10000) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // 1. 生成缓存key：用请求方法+URL作为唯一标识（比如 "GET:/goods/1"）
    const request = context.switchToHttp().getRequest();
    const cacheKey = `${request.method}:${request.url}`;

    // 2. 检查缓存：如果有且没过期，直接返回缓存数据（不执行接口）
    const cachedData = cacheStore.get(cacheKey);
    if (cachedData && Date.now() < cachedData.expireTime) {
      console.log(`从缓存返回：${cacheKey}`);
      return of(cachedData.data); // of：把数据包装成 Observable 流
    }

    // 3. 没有缓存：执行接口，把结果存入缓存
    return next.handle().pipe(
      tap((data) => {
        // 计算过期时间：当前时间 + 缓存时间
        const expireTime = Date.now() + this.ttl;
        cacheStore.set(cacheKey, { data, expireTime });
        console.log(`缓存数据：${cacheKey}，过期时间：${new Date(expireTime)}`);
      }),
    );
  }
}
