import { ArgumentsHost, Catch, RpcExceptionFilter } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { throwError } from 'rxjs';

@Catch(RpcException)
export class RpcAllExceptionFilter implements RpcExceptionFilter {
  catch(exception: RpcException, host: ArgumentsHost) {
    const ctx = host.switchToRpc();

    const data = ctx.getData(); // 获取调用时传递的数据
    const context = ctx.getContext(); // 获取底层传输上下文(例如 TCP、Redis、Kafka等)

    // 打印错误信息
    console.log('RPC调用出错:', {
      data: data, // 客户端发送的数据
      error: exception.getError(), // 错误详情
      timestamp: new Date().toISOString(),
    });

    return throwError(
      () =>
        new RpcException({
          code: 'RPC_ERROR',
          message: '服务调用失败',
          details:
            exception instanceof RpcException
              ? exception.getError()
              : (exception as any)?.message,
        }),
    );
  }
}
