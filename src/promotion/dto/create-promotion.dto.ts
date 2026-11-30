import {
  IsBoolean,
  IsDate,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
  MinLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export const PROMOTYPE = ['PERCENTAGE', 'FIXED'] as const;
export const PROMOTIONRULES = ['NEWMEMBER', 'WEEKDAY', 'DATE_RANGE'] as const;

export class CreatePromotionDTO {
  @IsString() @MinLength(1) name: string;

  @IsIn(PROMOTIONRULES) rule: (typeof PROMOTIONRULES)[number];
  @IsIn(PROMOTYPE) type: (typeof PROMOTYPE)[number];

  @IsInt() @Min(1) value: Number; // amount of  discount , 10 = 10%

  @IsInt() @Min(1) @Max(7) weekDay: number;
  @IsOptional() @Type(() => Date) @IsDate() startsAt: Date;
  @IsOptional() @Type(() => Date) @IsDate() endsAt: Date;
  @IsOptional() @IsInt() newMembersAt: number;
  @IsOptional() @IsInt() maxDiscount: number;
  @IsOptional() @IsInt() minSubtotal: number;
  @IsBoolean() @IsOptional() isActive: boolean;
}
