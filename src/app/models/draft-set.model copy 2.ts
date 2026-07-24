import { Draft } from "./draft.model";

export class DraftSetD {
    name!: string;
    categoryName!: string;
    rounds!: number;
    draft!: Draft[];
}