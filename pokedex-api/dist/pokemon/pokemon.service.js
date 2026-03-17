"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PokemonService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const pokemon_schema_1 = require("./schema/pokemon.schema");
const mongoose_2 = require("mongoose");
const axios_1 = __importDefault(require("axios"));
let PokemonService = class PokemonService {
    pokemonModule;
    constructor(pokemonModule) {
        this.pokemonModule = pokemonModule;
    }
    async findAll() {
        return this.pokemonModule.find();
    }
    async findPokemon(term) {
        let pokemon;
        if (term.match(/^[0-9a-fA-F]{24}$/)) {
            pokemon = await this.pokemonModule.findById(term);
        }
        else {
            pokemon = await this.pokemonModule.findOne({ name: term.toLowerCase() });
        }
        if (!pokemon) {
            throw new Error('Pokemon no encontrado');
        }
        return pokemon;
    }
    async createFromApi(name) {
        const existing = await this.pokemonModule.findOne({ name });
        if (existing) {
            return existing;
        }
        const response = await axios_1.default.get(`https://pokeapi.co/api/v2/pokemon/${name}`);
        const data = response.data;
        const pokemon = new this.pokemonModule({
            name: data.name,
            image: data.sprites.front_default,
            height: data.height,
            weight: data.weight,
            types: data.types.map(t => t.type.name),
        });
        return pokemon.save();
    }
    async deletePokemon(term) {
        let pokemon;
        if (term.match(/^[0-9a-fA-F]{24}$/)) {
            pokemon = await this.pokemonModule.findByIdAndDelete(term);
        }
        else {
            pokemon = await this.pokemonModule.findOneAndDelete({
                name: term.toLowerCase()
            });
        }
        if (!pokemon) {
            throw new Error("Pokemon no encontrado");
        }
        return pokemon;
    }
};
exports.PokemonService = PokemonService;
exports.PokemonService = PokemonService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(pokemon_schema_1.Pokemon.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], PokemonService);
//# sourceMappingURL=pokemon.service.js.map