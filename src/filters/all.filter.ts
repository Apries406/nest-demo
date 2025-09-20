import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
  HttpException,
} from '@nestjs/common';

// @Catch()：抓所有类型的错误（包括普通 Error）
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    // 先判断是不是 Nest 的 HTTP 错误，不是的话默认按 500 处理
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR; // 普通错误默认 500

    // 自定义返回：对 500 错误隐藏具体信息（避免泄露代码细节）
    const msg =
      status === 500
        ? '服务器开了个小差，请稍后再试～'
        : exception instanceof HttpException
          ? exception.getResponse()
          : '未知错误';

    // 记录详细错误日志（只在服务器端看，不返回给前端）
    console.error(`[兜底错误] URL:${request.url}`, exception);

    response.status(status).json({
      code: status,
      msg,
      requestUrl: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}
