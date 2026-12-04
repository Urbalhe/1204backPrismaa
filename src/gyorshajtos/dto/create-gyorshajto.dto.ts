import { IsBoolean, IsInt, IsOptional, IsPositive, IsString, Min, MinLength, Matches } from "class-validator";



export class CreateGyorshajtoDto {

  @IsString({
    message: 'A rendszámnak szövegnek kell lennie.',
  })
   @Matches(/^[A-Z]{2}-[A-Z]{2}-\d{3}$/, {
    message: 'Érvénytelen rendszám! Elvárt formátum: AA-AA-123.',
  })
  licensePlate: string;



@IsInt()
@IsPositive()
speed: number;

@IsInt()
@Min(0)
@IsPositive()
fine: number;

@IsOptional()
@IsBoolean()
active?: boolean

}
