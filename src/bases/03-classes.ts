import axios from "axios";
import type { Move, PokeapiResponse } from "../interfaces/pokeapi-response.interface";

export class Pokemon {
    // Properties
    public readonly id: number;
    public name: string;
    // public url: string;

    // Getter
    get imageUrl(): string {
        return `https://pokemon.com/${this.id}.jpg`;
    }

    // Constructor
    constructor(
        id: number,
        name: string) {
        this.id = id;
        this.name = name;
        // this.url = `https://pokemon.com/${this.id}.jpg`;
    }

    // Methods
    // private scream() {
    scream() {
        console.log(`${this.name.toUpperCase()}!!!`);
    }

    speak() {
        console.log(`${this.name}, ${this.name}`);
    }

    // Async methods
    async getMoves(): Promise<Move[]> {
        const { data } = await axios.get<PokeapiResponse>('https://pokeapi.co/api/v2/pokemon/4');
        console.log(data.moves);

        return data.moves;
    }
}

export const charmander = new Pokemon(4, 'Charmander');
// charmander.name = 'test';
// charmander.id = 10;

console.log(charmander);
console.log(charmander.imageUrl);

// charmander.scream();
// charmander.speak();

charmander.getMoves();