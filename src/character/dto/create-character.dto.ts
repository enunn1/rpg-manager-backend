import { IsInt, IsString, IsNotEmpty, Max, MaxLength, Min, MinLength, ValidateNested, IsDefined, IsObject, IsOptional, IsUUID } from 'class-validator'
import { Type } from 'class-transformer';
import { CharacterStatsDto } from './character-stats.dto';

export class CreateCharacterDto {

    @IsString()
    @MinLength(3)
    @MaxLength(100)
    name: string;

    @IsString()
    @IsNotEmpty()
@   MaxLength(50)
    class: string;

    @IsInt()
    @Min(1)
    @Max(20)
    level: number;

    @IsDefined()
    @IsObject()
    @ValidateNested()
    @Type(() => CharacterStatsDto) 
    stats: CharacterStatsDto;

    @IsOptional()
    @IsUUID()
    campaignId?: string;
}