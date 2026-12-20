import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from "../auth/jwt-auth.guard.js";
import { CharacterService } from './character.service.js';
import { CreateCharacterDto } from './dto/create-character.dto.js';

@UseGuards(JwtAuthGuard)
@Controller('character')
export class CharacterController {

    constructor (private characterService: CharacterService) {}

    @Post()
    @UseGuards(JwtAuthGuard)
    async createCharacter(@Req() req, @Body() dto: CreateCharacterDto) {
        return this.characterService.createCharacter(req.user.id, dto);
    }

    @Get()
    @UseGuards(JwtAuthGuard)
    async getUserCharacters(@Req() req) {
        return this.characterService.getCharacters(req.user.id);
    }
}
