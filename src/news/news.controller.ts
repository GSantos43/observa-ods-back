import { Body, Controller, DefaultValuePipe, Get, Param, ParseIntPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiHeader, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from '../auth/public.decorator';
import { ConvertNewsToActionDto, ImportNewsDto, UpdateNewsTriageDto } from '../common/dtos';
import { NewsImportKeyGuard } from './news-import-key.guard';
import { NewsService } from './news.service';

@ApiTags('news')
@Controller('news')
export class NewsController {
  constructor(private readonly service: NewsService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Lista notícias ativas para exibição pública' })
  findPublished(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('category') category?: string,
  ) {
    return this.service.findPublished(limit, category);
  }

  @Get('triage')
  @ApiOperation({ summary: 'Lista notícias para triagem administrativa' })
  findTriage(@Query('status') status?: string) {
    return this.service.findTriage(status);
  }

  @Get('triage/:id')
  @ApiOperation({ summary: 'Obtém uma notícia para análise e conversão' })
  findTriageItem(@Param('id') id: string) {
    return this.service.findTriageItem(id);
  }

  @Post('triage/:id/action')
  @ApiOperation({ summary: 'Converte a notícia em ação municipal vinculada' })
  convertToAction(@Param('id') id: string, @Body() dto: ConvertNewsToActionDto) {
    return this.service.convertToAction(id, dto);
  }

  @Patch('triage/:id')
  @ApiOperation({ summary: 'Atualiza a decisão de triagem da notícia' })
  updateTriage(@Param('id') id: string, @Body() dto: UpdateNewsTriageDto) {
    return this.service.updateTriage(id, dto.status);
  }

  @Public()
  @Post('import')
  @UseGuards(NewsImportKeyGuard)
  @ApiHeader({ name: 'X-N8N-Key', required: true, description: 'Chave exclusiva da integração n8n' })
  @ApiOperation({ summary: 'Cria ou atualiza uma notícia pela URL' })
  import(@Body() dto: ImportNewsDto) {
    return this.service.import(dto);
  }
}
