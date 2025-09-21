import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/goods/:spuId')
  getGoods(@Param('spuId', ParseIntPipe) spuId: number) {
    // 被 Pipe 转换成了 number 类型
    console.log(typeof spuId);
    return {
      message: '获取商品详情',
      success: true,
      data: {
        spu_id: spuId,
      },
    };
  }
}
