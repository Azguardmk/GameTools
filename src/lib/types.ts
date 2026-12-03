export type Table =
  | 'members'
  | 'definitions'
  | 'task_groups'
  | 'tasks'
  | 'items'
  | 'quest_chains'
  | 'quest_nodes'
  | 'quest_edges'
  | 'map_nodes'
  | 'map_edges'
  | 'ue_tables'
  | 'gdd_topics'
  | 'gdd_votes'
  | 'gdd_comments'
  | 'gdd_proposals';

export const TABLES: Table[] = [
  'members',
  'definitions',
  'task_groups',
  'tasks',
  'items',
  'quest_chains',
  'quest_nodes',
  'quest_edges',
  'map_nodes',
  'map_edges',
  'ue_tables',
  'gdd_topics',
  'gdd_votes',
  'gdd_comments',
  'gdd_proposals',
];

export interface Member {
  id: string;
  name: string;
  initials: string;
  color: string;
  email: string | null;
  sort: number;
}

export interface Definition {
  id: string;
  list: ListKey;
  name: string;
  color: string;
  sort: number;
  // List-specific fields (strings), plus a few richer ones such as a character's relations.
  extra: Record<string, any>;
}

export interface TaskGroup {
  id: string;
  name: string;
  color: string;
  sort: number;
  collapsed: boolean;
}

export interface Task {
  id: string;
  group_id: string;
  title: string;
  notes: string;
  assignees: string[];
  priority: string | null;
  status: string | null;
  done: boolean;
  done_by: string | null;
  done_at: string | null;
  sort: number;
}

export interface ItemSource {
  type: string; // definition id (source_type)
  text: string;
}

export interface Recipe {
  station: string | null; // definition id (station)
  time: string;
  learned_from: string;
  ingredients: { item: string; qty: number }[];
}

export interface Item {
  id: string;
  code: string;
  name: string;
  category: string | null;
  rarity: string | null;
  stack: number;
  value: number;
  weight: number;
  description: string;
  icon_url: string | null;
  sources: ItemSource[];
  recipe: Recipe | null;
  teaches: string | null;
  sort: number; // position in the item list (set with the up / down arrows)
  /** Unreal asset name (IDA_Steak…) when the item exists in the Unreal project. */
  ue_asset?: string | null;
  /** The item as it is in Unreal, from the last import (Game data → Import from Unreal). */
  ue?: UeItem | null;
}

export interface UeItem {
  name: string;
  class: string;
  path: string;
  category: string;
  ue_category: string;
  rarity: string;
  tier: number;
  stack: number;
  description: string;
  icon: string | null;
  nft: boolean;
  single_use: boolean;
  bound: boolean;
  ability: string | null;
  item_id: number | null;
  slot: string | null;
  props: Record<string, any>;
  /** Set when the asset was not in the last import. */
  removed?: boolean;
}

/** Recipes, drop tables, loot tables and shops as they are in Unreal. Items inside are Unreal asset names. */
export type UeKind = 'recipe' | 'drop_table' | 'loot_table' | 'shop';
export interface UeRecipe { code: string; table: string; result: string; qty: number; station: string; seconds: number; field: boolean; ingredients: { item: string; qty: number }[] }
export interface UeDropTable { code: string; path: string; entries: { item: string; chance: number; min: number; max: number; legacy_quest?: string | null }[] }
export interface UeLootTable {
  code: string; path: string; type: string;
  pools: { name: string; chance: number; min_rolls: number; max_rolls: number; unique: boolean; entries: { row?: string; item: string; weight: number; min: number; max: number; node_material?: string | null }[] }[];
}
export interface UeShop { code: string; path: string; name: string; vendors: string[]; entries: { item: string; buy: number; sell: number; can_buy: boolean; can_sell: boolean; currency: string | null }[] }
export interface UeTable {
  id: string;
  kind: UeKind;
  code: string;
  name: string;
  data: any;
  notes: string;
  imported_at: string;
}

export interface QuestChain {
  id: string;
  name: string;
  color: string;
  sort: number;
  /** Quest type (Main, Side…) from Definitions; colours the chain on the Quest map. */
  type?: string | null;
  /** Chapter (definition id) the chain belongs to; chains are grouped by chapter. */
  chapter?: string | null;
}

/** Quest map: whole chains plus flow nodes (start, end, AND, OR, pick one, go back, note). */
export type MapNodeKind = 'chain' | 'start' | 'end' | 'and' | 'or' | 'split' | 'back' | 'note';
export interface MapNode {
  id: string;
  kind: MapNodeKind;
  chain_id: string | null;
  x: number;
  y: number;
  data: { label?: string; text?: string; ref?: string | null };
}
export type MapEdgeKind = 'main' | 'side' | 'unlock' | 'fail';
export interface MapEdge {
  id: string;
  source: string;
  target: string;
  kind: MapEdgeKind;
  label: string;
}

export type NodeKind = 'start' | 'end' | 'quest' | 'dialogue' | 'condition' | 'action' | 'choice' | 'external' | 'note' | 'reroute';

export interface Objective {
  type: string | null;
  text: string;
  count: number;
}

export interface Reward {
  type: string | null; // definition id (reward_type)
  text: string;
  item: string | null; // optional item id
  amount: number;
}

export interface QuestData {
  code: string;
  name: string;
  description: string;
  level: string;
  giver: string;
  giver_id?: string | null; // definition id (character)
  type: string | null;
  region: string | null; // definition id (region)
  district: string | null; // definition id (district)
  status: string | null;
  assignee: string | null;
  objectives: Objective[];
  required_items: { item: string; qty: number }[];
  rewards: Reward[];
  // What the quest giver says when offering, while in progress, and on hand-in.
  dialogue?: { start: string; progress: string; complete: string };
}

export interface QuestNode {
  id: string;
  chain_id: string;
  kind: NodeKind;
  x: number;
  y: number;
  // quest → QuestData, condition → {text}, choice → {text}, external → {ref: quest node id}
  data: Record<string, any>;
}

export type EdgeKind = 'unlocks' | 'condition' | 'choice' | 'external' | 'response';

export interface QuestEdge {
  id: string;
  chain_id: string;
  source: string;
  target: string;
  kind: EdgeKind;
  label: string;
  // Which output a link leaves from: 'yes' / 'no' on conditions, otherwise null.
  source_handle: string | null;
}

export type ListKey =
  | 'item_category'
  | 'rarity'
  | 'station'
  | 'source_type'
  | 'character'
  | 'variable'
  | 'quest_type'
  | 'region'
  | 'district'
  | 'objective_type'
  | 'reward_type'
  | 'quest_status'
  | 'task_priority'
  | 'task_status'
  | 'faction_leader'
  | 'location'
  | 'building'
  | 'chapter';

export interface ListMeta {
  key: ListKey;
  group: 'World' | 'Player factions' | 'Items' | 'Quests' | 'Tasks';
  title: string;
  enumName: string;
  description: string;
  extras: { key: string; label: string; placeholder?: string; ref?: ListKey; options?: string[] }[];
  /** Entries have a profile page (opened from the list). */
  profile?: boolean;
}

/** Kinds of location. Towns, Villages, Water Towns and Cabins are the plot settlements on the Europe map. */
export const LOCATION_KINDS = ['Place', 'Town', 'Village', 'Water Town', 'Cabin', 'City', 'Landmark'] as const;
export type LocationKind = (typeof LOCATION_KINDS)[number];

export const LISTS: ListMeta[] = [
  { key: 'faction_leader', group: 'Player factions', title: 'Faction leaders', enumName: 'E_FactionLeader',
    description: 'The leaders of the factions players can join. Each leader’s colour is used for their faction.',
    extras: [{ key: 'faction', label: 'Faction', placeholder: 'Faction name' }, { key: 'hq', label: 'Headquarters', ref: 'district' }, { key: 'notes', label: 'Notes', placeholder: 'Style, perks, rivals…' }] },
  { key: 'item_category', group: 'Items', title: 'Item categories', enumName: 'E_ItemCategory',
    description: 'Every item belongs to one category. It sets the ID prefix and default stack size for new items.',
    extras: [{ key: 'prefix', label: 'ID prefix', placeholder: 'ITM_' }, { key: 'default_stack', label: 'Default stack', placeholder: '1' }] },
  { key: 'rarity', group: 'Items', title: 'Rarities', enumName: 'E_ItemRarity',
    description: 'Rarity sets the colour of an item’s name and icon frame everywhere.',
    extras: [{ key: 'tier', label: 'Tier', placeholder: '1' }] },
  { key: 'station', group: 'Items', title: 'Crafting stations', enumName: 'E_CraftingStation',
    description: 'Where recipes are crafted.', extras: [] },
  { key: 'source_type', group: 'Items', title: 'Source types', enumName: 'E_ItemSource',
    description: 'Ways a player can get an item.', extras: [] },
  { key: 'character', group: 'World', title: 'Characters / NPCs', enumName: 'E_Character',
    description: 'NPCs and other characters. Used as quest givers and as speakers in dialogue nodes.',
    extras: [
      { key: 'region', label: 'Region', ref: 'region' },
      { key: 'district', label: 'District', ref: 'district' },
      { key: 'location', label: 'Location', ref: 'location' },
      { key: 'role', label: 'Role', placeholder: 'e.g. Clockmaker' },
    ],
    profile: true },
  { key: 'location', group: 'World', title: 'Locations', enumName: 'E_Location',
    description: 'Named places: a square, a market, the train station — and on the Europe map the Towns, Villages, Water Towns and Cabins. NPCs and buildings can be placed at a location.',
    extras: [{ key: 'kind', label: 'Type', options: [...LOCATION_KINDS] }, { key: 'number', label: 'No.', placeholder: '#' }, { key: 'region', label: 'Region', ref: 'region' }, { key: 'district', label: 'District', ref: 'district' }, { key: 'notes', label: 'Notes', placeholder: 'What is here' }] },
  { key: 'building', group: 'World', title: 'Buildings', enumName: 'E_Building',
    description: 'Buildings NPCs live or work in. Each building can sit at a location.',
    extras: [{ key: 'location', label: 'Location', ref: 'location' }, { key: 'district', label: 'District', ref: 'district' }, { key: 'notes', label: 'Notes', placeholder: 'e.g. Clock shop, 3 floors' }] },
  { key: 'variable', group: 'Quests', title: 'Story variables', enumName: 'E_StoryVariable',
    description: 'Flags and counters the story remembers, e.g. helped_guild or rep_city_watch. Conditions check them and “Set variable” nodes change them.',
    extras: [{ key: 'type', label: 'Type', options: ['Boolean', 'Integer', 'Text'] }, { key: 'default', label: 'Starts as', placeholder: 'false / 0 / text' }, { key: 'notes', label: 'Set when → effect', placeholder: 'When it is set and what it does' }] },
  { key: 'chapter', group: 'Quests', title: 'Chapters', enumName: 'E_StoryChapter',
    description: 'Story chapters (Prologue, Chapter 1…). Each quest chain belongs to a chapter; the order here is the story order.',
    extras: [{ key: 'levels', label: 'Levels', placeholder: 'e.g. 1–3' }, { key: 'summary', label: 'Summary', placeholder: 'What happens in this chapter' }] },
  { key: 'quest_type', group: 'Quests', title: 'Quest types', enumName: 'E_QuestType',
    description: 'The kind of quest, shown on every quest node.', extras: [] },
  { key: 'region', group: 'World', title: 'Regions', enumName: 'E_Region',
    description: 'The big areas of the world (New Paris, Floating Islands, Europe…). Districts belong to a region.', extras: [] },
  { key: 'district', group: 'World', title: 'Districts', enumName: 'E_District',
    description: 'Districts inside a region, with their plot count. Quests and other content can be placed in a district.',
    extras: [{ key: 'region', label: 'Region', ref: 'region' }, { key: 'plots', label: 'Plots', placeholder: '0' }] },
  { key: 'objective_type', group: 'Quests', title: 'Objective types', enumName: 'E_ObjectiveType',
    description: 'What a quest asks the player to do.', extras: [] },
  { key: 'reward_type', group: 'Quests', title: 'Reward types', enumName: 'E_RewardType',
    description: 'What a quest can give the player.', extras: [] },
  { key: 'quest_status', group: 'Quests', title: 'Quest statuses', enumName: 'E_QuestDevStatus',
    description: 'How far along a quest is in development.', extras: [] },
  { key: 'task_priority', group: 'Tasks', title: 'Task priorities', enumName: 'E_TaskPriority',
    description: 'Priorities on the task board.', extras: [] },
  { key: 'task_status', group: 'Tasks', title: 'Task statuses', enumName: 'E_TaskStatus',
    description: 'Statuses on the task board. Ticking a task’s checkbox marks it done whatever its status.', extras: [] },
];

export function enumKey(name: string): string {
  return name
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join('');
}

// ---------- GDD merge board ----------
export interface GddTopic {
  id: string;
  chapter: string;
  title: string;
  sort: number;
  kind: 'agree' | 'conflict' | 'single' | 'gap';
  summary: string;
  excerpts: Partial<Record<'v1' | 'v2' | 'v3', { text: string; ref: string }>>;
  options: { key: string; label: string; text: string }[];
  notes: string;
}

export interface GddVote {
  id: string;
  topic_id: string;
  voter: string;
  voter_email: string;
  option: string;
  created_at?: string;
  updated_at?: string;
}

export interface GddComment {
  id: string;
  topic_id: string;
  author: string;
  author_email: string;
  body: string;
  created_at: string;
}

export interface GddProposal {
  id: string;
  topic_id: string;
  author: string;
  author_email: string;
  label: string;
  text: string;
  created_at: string;
}
