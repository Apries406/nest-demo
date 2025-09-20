import { Injectable } from '@nestjs/common';
import { Cat } from './interface/cat.interface';

@Injectable()
export class CatsService {
  private readonly cats: Cat[] = [];

  add(cat: Cat) {
    console.log('service');
    return this.cats.push(cat);
  }

  findAll(): Cat[] {
    return this.cats;
  }
}
