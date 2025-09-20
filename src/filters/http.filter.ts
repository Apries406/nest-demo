import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    // 1. 拿到「请求响应对象」
    const ctx = host.switchToHttp(); // 由于 Nest 支持 WS， RPC， HTTP，我们需要显式切换到 HTTP 上下文
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    // 2. 拿到异常原始信息
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    // 3. 保持错误码规范返回
    response.status(status).json({
      code: status,
      msg:
        typeof exceptionResponse === 'string'
          ? exceptionResponse
          : (exceptionResponse as any).message,
      requestUrl: request.url, // 记录请求的 URL， 方便排查
      timestamp: new Date().toISOString(), // 错误发生的时间
    });
  }
}
