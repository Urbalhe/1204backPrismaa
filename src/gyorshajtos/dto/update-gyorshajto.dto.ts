import { PartialType } from '@nestjs/mapped-types';
import { CreateGyorshajtoDto } from './create-gyorshajto.dto.js';

export class UpdateGyorshajtoDto extends PartialType(CreateGyorshajtoDto) {}
