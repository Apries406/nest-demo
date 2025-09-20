import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  NotFoundException,
} from '@nestjs/common';

@Catch(NotFoundException)
export class NotFoundExceptionFilter implements ExceptionFilter {
  catch(exception: NotFoundException, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse();
    response.status(404).json({
      code: 1004,
      msg: '哎呀，你要找的页面/数据跑丢啦～', // 自定义友好提示
      timestamp: new Date().toISOString(),
    });
  }
}
