import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { EquipmentsService } from './equipments.service.js';
import { STATUSES, TYPES, validateEquipment } from './equipments.validation.js';

const MAX_LIMIT = 50;

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly service: EquipmentsService) {}

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const p = Number(page);
    const l = Number(limit);
    if (!Number.isInteger(p) || p < 1)
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    if (!Number.isInteger(l) || l < 1 || l > MAX_LIMIT)
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    if (type !== undefined && !TYPES.includes(type))
      throw new BadRequestException(`type ต้องเป็นหนึ่งใน ${TYPES.join(', ')}`);
    if (status !== undefined && !STATUSES.includes(status))
      throw new BadRequestException(`status ต้องเป็นหนึ่งใน ${STATUSES.join(', ')}`);
    return this.service.findAll(type, status, p, l);
  }

  @Get('search') // ต้องอยู่ก่อน :id เสมอ
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '')
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    return { data: this.service.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() body: unknown) {
    return this.service.create(validateEquipment(body, false) as any);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    this.service.findOne(id);
    return this.service.update(id, validateEquipment(body, true) as any);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.service.remove(id);
  }
}