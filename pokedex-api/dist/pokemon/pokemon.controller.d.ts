import { PokemonService } from './pokemon.service';
import { DiscoverPokemonDto } from './DTO/discover-pokemon.dto';
export declare class PokemonController {
    private readonly pokemonService;
    constructor(pokemonService: PokemonService);
    discoverPokemon(discoverPokemonDto: DiscoverPokemonDto): Promise<import("mongoose").Document<unknown, {}, import("./schema/pokemon.schema").Pokemon, {}, import("mongoose").DefaultSchemaOptions> & import("./schema/pokemon.schema").Pokemon & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(): Promise<(import("mongoose").Document<unknown, {}, import("./schema/pokemon.schema").Pokemon, {}, import("mongoose").DefaultSchemaOptions> & import("./schema/pokemon.schema").Pokemon & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findPokemon(term: string): Promise<any>;
    removePokemon(name: string): Promise<any>;
}
