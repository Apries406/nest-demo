import {
  Body,
  Controller,
  Get,
  HttpException,
  Optional,
  Post,
  UseFilters,
} from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto';
import { CatsService } from './cats.service';
import { Cat } from './interface/cat.interface';
import { HttpService } from 'src/http/http.service';
import { HttpExceptionFilter } from 'src/filters/http.filter';

@Controller('cats')
@UseFilters(HttpExceptionFilter) // 单个控制器局部使用，影响所有接口
export class CatsController {
  constructor(
    private catsService: CatsService,
    @Optional() optionService: HttpService<string>,
  ) {}

  @UseFilters(HttpExceptionFilter)
  async findAll(): Promise<Cat[]> {
    return this.catsService.findAll();
  }

  @Post()
  @UseFilters(HttpExceptionFilter) // 单个接口局部使用（这里仅作演示）
  async add(@Body() createCatDto: CreateCatDto) {
    if (!createCatDto?.name || createCatDto.name === '') {
      throw new HttpException('必须包含「姓名」', 400); // 会被专门处理 HttpException 的 Filter 捕获
    }
    return this.catsService.add(createCatDto);
  }
}
