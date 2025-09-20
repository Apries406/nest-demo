import { ArgumentsHost, Catch, WsExceptionFilter } from '@nestjs/common';
import { WsException } from '@nestjs/websockets';

@Catch(WsException)
export class WsAllExceptionsFilter implements WsExceptionFilter {
  catch(exception: WsException, host: ArgumentsHost) {
    const ctx = host.switchToWs();
    const client = ctx.getClient();

    // 给客户端返回自定义的错误信息，而不是默认断开链接
    client.emit('error', {
      code: 999,
      msg: exception.getError(),
      time: new Date().getTime(),
    });
  }
}
