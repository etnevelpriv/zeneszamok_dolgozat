import { IsBoolean, IsInt, IsString } from "class-validator";

export class CreateZeneszamokDto {
    @IsString()
    name:string;
    @IsInt()
    plays: number;
    @IsString()
    artist: string;
    @IsBoolean()
    isHungarian: boolean;
    @IsInt()
    releaseYear:number;
}
