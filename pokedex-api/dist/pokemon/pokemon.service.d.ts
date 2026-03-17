import { Pokemon } from './schema/pokemon.schema';
import { Model } from 'mongoose';
export declare class PokemonService {
    private pokemonModule;
    constructor(pokemonModule: Model<Pokemon>);
    findAll(): Promise<(import("mongoose").Document<unknown, {}, Pokemon, {}, import("mongoose").DefaultSchemaOptions> & Pokemon & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findPokemon(term: string): Promise<any>;
    createFromApi(name: string): Promise<import("mongoose").Document<unknown, {}, Pokemon, {}, import("mongoose").DefaultSchemaOptions> & Pokemon & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    deletePokemon(term: string): Promise<any>;
}
