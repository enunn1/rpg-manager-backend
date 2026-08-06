import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateCampaignDto } from "./dto/create-campaign.dto.js";
import { randomBytes } from 'crypto';

@Injectable()
export class CampaignService {

    constructor(private prisma: PrismaService) {}

    async createCampaign(userId: string, dto: CreateCampaignDto) {
        return this.prisma.campaign.create({
            data: {
                name: dto.name,
                description: dto.description,
                createdBy: {
                    connect: { id: userId },
                },
                members: {
                    create: {
                        user: {
                            connect: {id: userId}
                        },
                        role: 'DM',
                    },
                },
            },
            include: {
                members: true,
                createdBy: true
            },
        });
    }

    async getUserCampaigns(userId: string) {
        const campaigns = await this.prisma.campaign.findMany({
            where: {
                members: {
                    some: { userId },
                },
            }, include: {
                members: {
                    where: { userId },
                    select: { role: true }
                },
                createdBy: true,
            }, orderBy: {
                createdAt: 'desc'
            },
        });

        return campaigns;
    }

    async getCampaignById(userId: string, campaignId: string) {
        return this.prisma.campaign.findFirst({
            where: {
            id: campaignId,
            members: {
                some: { userId }
            }
            },
            include: {
            members: {
                include: {
                user: true
                }
            },
            createdBy: true
            }
        });
    }

    async createInvite(campaignId: string, userId: string) {
        const membership = await this.prisma.campaignMember.findFirst({
            where: {
            campaignId,
            userId,
            role: 'DM',
            },
        });

        if (!membership) {
            throw new ForbiddenException('Only DMs can invite players.');
        }

        const code = randomBytes(4).toString('hex').toUpperCase();

        return this.prisma.campaignInvite.create({
            data: {
            code,
            campaign: { connect: { id: campaignId } },
            createdBy: { connect: { id: userId } },
            expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
            },
        });
    }

    async joinCampaign(userId: string, code: string) {
        const invite = await this.prisma.campaignInvite.findUnique({
            where: { code },
        });

        if (!invite || invite.expiresAt < new Date()) {
            throw new BadRequestException('Invalid or expired invite code.');
        }

        const existingMembership = await this.prisma.campaignMember.findFirst({
            where: {
            userId,
            campaignId: invite.campaignId,
            },
        });

        if (existingMembership) {
            throw new BadRequestException('You are already in this campaign.');
        }

        return this.prisma.campaignMember.create({
            data: {
            role: 'PLAYER',
            user: { connect: { id: userId } },
            campaign: { connect: { id: invite.campaignId } },
            },
        });
    }
}