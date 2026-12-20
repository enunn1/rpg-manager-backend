import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCharacterDto } from './dto/create-character.dto';

@Injectable()
export class CharacterService {

    constructor(private prisma: PrismaService) {}

    async createCharacter(userId: string, dto: CreateCharacterDto) {
        return this.prisma.character.create({
            data: {
                name: dto.name,
                class: dto.class,
                level: dto.level,
                stats: {
                    strength: dto.stats.strength,
                    dexterity: dto.stats.dexterity,
                    constitution: dto.stats.constitution,
                    intelligence: dto.stats.intelligence,
                    wisdom: dto.stats.wisdom,
                    charisma: dto.stats.charisma
                },
                ...(dto.campaignId && {
                    campaign: {
                        connect: { id: dto.campaignId }
                    }
                }),
                player: {
                    connect: { id: userId },
                },
            }
        });
    }

    async getCharacters(userId: string) {
        const characters = await this.prisma.character.findMany({
            where: {
                playerUserId: userId
            }, orderBy: {
                createdAt: 'desc'
            },
        });

        return characters;
    }

}
