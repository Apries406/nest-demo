import { ArgumentsHost, ExceptionFilter } from '@nestjs/common';

export class ClientErrorFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse();
    const status = exception.getStatus();
    // 根据不同错误类型返回不同提示
    const msg =
      status === 400 ? '参数填错啦，再检查下～' : '你没权限干这个哦～';

    response
      .status(status)
      .json({ code: status, msg, timestamp: new Date().toISOString() });
  }
}
