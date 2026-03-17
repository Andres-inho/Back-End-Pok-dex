import { Document } from "mongoose";
export type PokemonDocument = Pokemon & Document;
export declare class Pokemon {
    name: string;
    image: string;
    height: number;
    weight: number;
    types: string[];
}
export declare const PokemonSchema: import("mongoose").Schema<Pokemon, import("mongoose").Model<Pokemon, any, any, any, (Document<unknown, any, Pokemon, any, import("mongoose").DefaultSchemaOptions> & Pokemon & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | (Document<unknown, any, Pokemon, any, import("mongoose").DefaultSchemaOptions> & Pokemon & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}), any, Pokemon>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Pokemon, Document<unknown, {}, Pokemon, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Pokemon & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Pokemon, Document<unknown, {}, Pokemon, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Pokemon & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    image?: import("mongoose").SchemaDefinitionProperty<string, Pokemon, Document<unknown, {}, Pokemon, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Pokemon & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    height?: import("mongoose").SchemaDefinitionProperty<number, Pokemon, Document<unknown, {}, Pokemon, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Pokemon & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    weight?: import("mongoose").SchemaDefinitionProperty<number, Pokemon, Document<unknown, {}, Pokemon, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Pokemon & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    types?: import("mongoose").SchemaDefinitionProperty<string[], Pokemon, Document<unknown, {}, Pokemon, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Pokemon & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Pokemon>;
