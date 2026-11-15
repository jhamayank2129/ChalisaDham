import texts from './aarti-texts.json';
import type {Chalisa} from './chalisas';

export type Aarti = Chalisa & {deity:string; deityHindi:string; deityName:string};
export const aartis:Aarti[]=texts.map(item=>({...item,status:'verified' as const}));
