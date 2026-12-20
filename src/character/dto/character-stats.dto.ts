import { IsInt, Max, Min } from 'class-validator'


export class CharacterStatsDto {
     
    @IsInt()
    @Min(1)
    @Max(30)
    strength: number;

    @IsInt()
    @Min(1)
    @Max(30)
    constitution: number;

    @IsInt()
    @Min(1)
    @Max(30)
    dexterity: number;

    @IsInt()
    @Min(1)
    @Max(30)
    intelligence: number;

    @IsInt()
    @Min(1)
    @Max(30)
    charisma: number;

    @IsInt()
    @Min(1)
    @Max(30)
    wisdom: number;
}