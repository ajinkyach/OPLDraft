import { Draft } from "./draft.model";

export class DraftSet {
    name!: string;
    categoryName!: string;
    rounds!: number;
    draft!: Draft[];
}