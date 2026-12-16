import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { importedRecipes } from './importedRecipes'

const recipeImages = import.meta.glob<string>('../images recipes/**/*.jpeg', { eager: true, query: '?url', import: 'default' })
const recipeImageFolders: Record<string, string> = {
  'Je réussis ma détox sucre 1': 'Je réussis ma détox sucre 1',
  'Je réussis ma détox sucre 2': 'Je réussis ma détox surce 2',
  'Zéro sucre & ig bas le déclic santé': 'Zéro sucre & ig bas le déclic santé',
}

type StoreChoice = { name: string; preference: number }
type UnitConversion = { unit: string; factorToBaseUnit: number }
type Ingredient = {
  name: string
  amount: number
  unit: string
  stores: StoreChoice[]
  baseUnit?: string
  unitConversions?: UnitConversion[]
  note?: string
}
type RecipeSource = { book: string; page: number | null; confidence?: number; image?: string; notes?: string }
type Recipe = {
  id: string
  name: string
  category: string
  types: string[]
  time: number
  servings: number
  ingredients: Ingredient[]
  instructions: string[]
  source?: RecipeSource
}
// Recipe ingredients with an empty store list inherit the stores of their catalog entry.
type IngredientInfo = { name: string; baseUnit: string; stores: string[] }
type RecipeDraft = Omit<Recipe, 'id'> & { id?: string }
type PlanItem = {
  id: string
  recipeId: string
  servings: number
  date: string
  needs: Record<string, boolean>
  stores: Record<string, string>
  ingredientAmounts?: Record<string, number>
}
type GroceryItem = {
  id: string
  name: string
  amount: number
  unit: string
  store: string
  checked: boolean
}
type GroceryList = {
  id: string
  name: string
  createdAt: string
  items: GroceryItem[]
}
type SavedWeeklyPlan = {
  id: string
  name: string
  createdAt: string
  items: PlanItem[]
}
type RecipeMetadata = Record<string, { rating: number; lastCookedAt: string | null }>
type Shop = { name: string; address: string }
type HouseholdItem = { id: string; name: string; amount: number; unit: string; frequency: number; frequencyUnit: 'days' | 'weeks' | 'months'; lastBought: string; store: string; stores?: string[] }
type FamilyConfig = { projectUrl: string; anonKey: string; accessCode: string }
type SharedAppState = {
  recipes: Recipe[]
  plan: PlanItem[]
  lists: GroceryList[]
  savedPlans: SavedWeeklyPlan[]
  recipeMetadata: RecipeMetadata
  ingredientCatalog: IngredientInfo[]
  seededRecipeIds: string[]
  shops: Shop[]
  householdItems: HouseholdItem[]
}
type RemoteFamilyState = { state: SharedAppState | null; updatedAt: string | null }
type SyncStatus = 'local' | 'connecting' | 'connected' | 'syncing' | 'error'

const storeNames = ['Colruyt ch. Wavre', 'Delhaize Hankar', 'Delhaize Boileau', 'Carrefour Thieffry', 'Farm Hankar']
const defaultStoreNames = storeNames.filter((name) => /^(Colruyt|Delhaize|Carrefour)/.test(name))
const defaultShops: Shop[] = storeNames.map((name) => ({ name, address: '' }))
const householdDefaults: HouseholdItem[] = [
  ['Liquide vaisselle', 1, 'pièce', 1, 'months'], ['Sel', 1, 'pièce', 2, 'months'], ['Sucre', 1, 'pièce', 2, 'months'], ['Poivre', 1, 'pièce', 2, 'months'], ['Eau déminéralisée', 1, 'pièce', 2, 'months'], ['Eau plate', 1, 'pack', 1, 'weeks'], ['Eau pétillante', 1, 'pack', 1, 'weeks'], ['Papier toilette', 1, 'pack', 2, 'weeks'], ['Shampooing', 1, 'pièce', 2, 'months'],
].map(([name, amount, unit, frequency, frequencyUnit]) => ({ id: String(name), name: String(name), amount: Number(amount), unit: String(unit), frequency: Number(frequency), frequencyUnit: frequencyUnit as HouseholdItem['frequencyUnit'], lastBought: '', store: storeNames[0] }))
const shopsStorageKey = 'table-and-thyme-shops'
const householdStorageKey = 'table-and-thyme-household-items'
const catalogStorageKey = 'table-and-thyme-ingredient-catalog'
const seededStorageKey = 'table-and-thyme-seeded-recipe-ids'
const legacyStoreAliases: Record<string, string> = {
  Boucherie: 'Delhaize Hankar',
  Marché: 'Farm Hankar',
  Supermarché: 'Colruyt ch. Wavre',
  Fromagerie: 'Delhaize Boileau',
}
const recipeStorageKey = 'table-and-thyme-recipes'

const baseRecipes: Recipe[] = [
  {
    id: 'lemon-chicken',
    name: 'Poulet au citron et pommes de terre croustillantes',
    category: 'UN CLASSIQUE DE LA SEMAINE',
    types: ['Viande', 'Cuisine européenne'],
    time: 40,
    servings: 2,
    ingredients: [
      { name: 'Filet de poulet', amount: 300, unit: 'g', stores: [{ name: 'Boucherie', preference: 1 }, { name: 'Marché', preference: 2 }] },
      { name: 'Pommes de terre', amount: 500, unit: 'g', stores: [{ name: 'Marché', preference: 1 }, { name: 'Supermarché', preference: 2 }] },
      { name: 'Citron', amount: 1, unit: 'pièce', stores: [{ name: 'Marché', preference: 1 }, { name: 'Supermarché', preference: 2 }] },
      { name: 'Haricots verts', amount: 200, unit: 'g', stores: [{ name: 'Marché', preference: 1 }, { name: 'Supermarché', preference: 2 }] },
      { name: "Huile d’olive", amount: 2, unit: 'c. à soupe', stores: [{ name: 'Supermarché', preference: 1 }] },
    ],
    instructions: ['Préchauffez le four à 210 °C. Coupez les pommes de terre en quartiers et mélangez-les avec l’huile d’olive, du sel et du poivre.', 'Enfournez les pommes de terre pendant 30 minutes en les retournant à mi-cuisson. Assaisonnez le poulet et faites-le dorer à la poêle jusqu’à ce qu’il soit cuit.', 'Faites cuire les haricots verts à la vapeur. Arrosez le poulet de jus de citron et servez le tout.'],
  },
  {
    id: 'courgette-pasta',
    name: 'Pâtes crémeuses aux courgettes et au basilic',
    category: 'RAPIDE ET FRAIS',
    types: ['Végétarien', 'Cuisine italienne'],
    time: 25,
    servings: 2,
    ingredients: [
      { name: 'Pâtes', amount: 180, unit: 'g', stores: [{ name: 'Supermarché', preference: 1 }] },
      { name: 'Courgette', amount: 2, unit: 'pièce', stores: [{ name: 'Marché', preference: 1 }, { name: 'Supermarché', preference: 2 }] },
      { name: 'Crème', amount: 120, unit: 'ml', stores: [{ name: 'Supermarché', preference: 1 }] },
      { name: 'Parmesan', amount: 40, unit: 'g', stores: [{ name: 'Fromagerie', preference: 1 }, { name: 'Supermarché', preference: 2 }] },
      { name: 'Basilic frais', amount: 10, unit: 'g', stores: [{ name: 'Marché', preference: 1 }] },
    ],
    instructions: ['Faites cuire les pâtes dans de l’eau salée jusqu’à ce qu’elles soient al dente. Réservez une tasse d’eau de cuisson.', 'Coupez la courgette en rondelles et faites-la revenir jusqu’à ce qu’elle soit dorée. Ajoutez la crème et un peu d’eau de cuisson.', 'Mélangez avec les pâtes, le parmesan et le basilic effeuillé. Assaisonnez à votre goût.'],
  },
  {
    id: 'chickpea-curry',
    name: 'Curry de pois chiches au lait de coco',
    category: 'VÉGÉTAL',
    types: ['Végétarien', 'Cuisine indienne'],
    time: 35,
    servings: 3,
    ingredients: [
      { name: 'Pois chiches', amount: 2, unit: 'boîtes', stores: [{ name: 'Supermarché', preference: 1 }] },
      { name: 'Lait de coco', amount: 400, unit: 'ml', stores: [{ name: 'Supermarché', preference: 1 }] },
      { name: 'Épinards', amount: 150, unit: 'g', stores: [{ name: 'Marché', preference: 1 }, { name: 'Supermarché', preference: 2 }] },
      { name: 'Oignon jaune', amount: 1, unit: 'pièce', stores: [{ name: 'Marché', preference: 1 }, { name: 'Supermarché', preference: 2 }] },
      { name: 'Pâte de curry', amount: 2, unit: 'c. à soupe', stores: [{ name: 'Supermarché', preference: 1 }] },
    ],
    instructions: ['Émincez l’oignon et faites-le revenir doucement jusqu’à ce qu’il soit tendre. Ajoutez la pâte de curry et faites cuire une minute.', 'Ajoutez les pois chiches égouttés et le lait de coco. Laissez mijoter 20 minutes.', 'Incorporez les épinards et laissez-les fondre. Servez avec du riz ou du pain plat.'],
  },
]

const storageKey = 'table-and-thyme-grocery-lists'
const planStorageKey = 'table-and-thyme-weekly-plan'
const savedPlansStorageKey = 'table-and-thyme-saved-weekly-plans'
const recipeMetadataStorageKey = 'table-and-thyme-recipe-metadata'
const familyConfigStorageKey = 'table-and-thyme-family-connection'
const supabaseProjectUrl = 'https://kdcgareakwfnjisntlyj.supabase.co'
const supabasePublishableKey = 'sb_publishable_aKw1gSxU_uuVtf_7NJh2nw_6ZiPv9wQ'
const todayLabel = new Date().toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })
const legacyTextTranslations: Record<string, string> = {
  'Chicken breast': 'Filet de poulet',
  Potatoes: 'Pommes de terre',
  Lemon: 'Citron',
  'Green beans': 'Haricots verts',
  'Olive oil': "Huile d’olive",
  Pasta: 'Pâtes',
  Cream: 'Crème',
  'Fresh basil': 'Basilic frais',
  Chickpeas: 'Pois chiches',
  'Coconut milk': 'Lait de coco',
  Spinach: 'Épinards',
  'Yellow onion': 'Oignon jaune',
  'Curry paste': 'Pâte de curry',
  Butcher: 'Boucherie',
  Market: 'Marché',
  Supermarket: 'Supermarché',
  'Cheese shop': 'Fromagerie',
  'Grocery list': 'Liste de courses',
  'Weekly plan': 'Menu de la semaine',
}

const mojibakeReplacements: Record<string, string> = {
  'Ã‰': 'É',
  'Ã€': 'À',
  'Ã©': 'é',
  'Ã¨': 'è',
  'Ãª': 'ê',
  'Ã ': 'à',
  'Ã¢': 'â',
  'Ã®': 'î',
  'Ã»': 'û',
  'Ã´': 'ô',
  'Ã¯': 'ï',
  'Ã¼': 'ü',
  'Ã¶': 'ö',
  'Ã§': 'ç',
  'Ã±': 'ñ',
  'Ã³': 'ó',
  'Ãº': 'ú',
  'Ã£': 'ã',
  'Ã¹': 'ù',
  'Ã­': 'í',
  'Ã—': '×',
  'Â°': '°',
  'Â·': '·',
  'â€™': '’',
  'â€¦': '…',
  'â†\u0090': '←',
  'â†’': '→',
  'âˆ’': '−',
  'âŒƒ': '⌃',
  'âŒ„': '⌄',
  'âŒ•': '⌕',
  'âŒ–': '⌖',
  'â–¤': '▤',
  'â–¦': '▦',
  'â—·': '◷',
  'â˜…': '★',
  'â˜·': '☷',
  'âœ³': '✳',
}

function repairFrenchText(value: string): string {
  return Object.entries(mojibakeReplacements)
    .sort(([left], [right]) => right.length - left.length)
    .reduce((text, [broken, correct]) => text.split(broken).join(correct), value)
}

function normalizeStoreName(value: string): string {
  const repaired = repairFrenchText(value)
  const normalized = legacyStoreAliases[repaired] ?? repaired
  return normalized
}

function readRecipes(): Recipe[] {
  const saved = readStored<Recipe[] | null>(recipeStorageKey, null)
  return normalizeRecipes(saved?.length ? saved : baseRecipes)
}

// Adds imported recipes that were never seeded on this data set; deleted ones stay deleted.
function applySeed(current: Recipe[], seededIds: string[]): { recipes: Recipe[]; seededIds: string[]; changed: boolean } {
  const known = new Set(seededIds)
  const present = new Set(current.map((recipe) => recipe.id))
  const added = normalizeRecipes(importedRecipes.filter((recipe) => !known.has(recipe.id) && !present.has(recipe.id)))
  const nextSeeded = [...new Set([...seededIds, ...importedRecipes.map((recipe) => recipe.id)])]
  return { recipes: added.length ? [...current, ...added] : current, seededIds: nextSeeded, changed: added.length > 0 || nextSeeded.length !== seededIds.length }
}

function completeCatalog(catalog: IngredientInfo[], recipes: Recipe[]): IngredientInfo[] {
  const known = new Set(catalog.map((entry) => entry.name.toLowerCase()))
  const unitCounts = new Map<string, Map<string, number>>()
  recipes.forEach((recipe) => recipe.ingredients.forEach((ingredient) => {
    const key = ingredient.name.toLowerCase()
    const counts = unitCounts.get(key) ?? new Map<string, number>()
    const unit = ingredient.baseUnit ?? ingredient.unit
    counts.set(unit, (counts.get(unit) ?? 0) + (unit === 'au goût' ? 0.1 : 1))
    unitCounts.set(key, counts)
  }))
  const added: IngredientInfo[] = []
  recipes.forEach((recipe) => recipe.ingredients.forEach((ingredient) => {
    const key = ingredient.name.toLowerCase()
    if (!key || known.has(key)) return
    known.add(key)
    const [baseUnit] = [...(unitCounts.get(key) ?? [])].sort((a, b) => b[1] - a[1])[0] ?? [ingredient.unit]
    added.push({ name: ingredient.name, baseUnit, stores: [...defaultStoreNames] })
  }))
  return added.length ? [...catalog, ...added].sort((a, b) => a.name.localeCompare(b.name, 'fr')) : catalog
}

function readInitialRecipeData() {
  const seeded = applySeed(readRecipes(), readStored<string[]>(seededStorageKey, []))
  const catalog = completeCatalog(readStored<IngredientInfo[]>(catalogStorageKey, []), seeded.recipes)
  return { ...seeded, catalog }
}

function effectiveStores(ingredient: Ingredient, catalog: IngredientInfo[], available = storeNames): StoreChoice[] {
  if (ingredient.stores.length) {
    const allowed = ingredient.stores.filter((store) => available.includes(store.name))
    if (allowed.length) return allowed
  }
  const entry = catalog.find((item) => item.name.toLowerCase() === ingredient.name.toLowerCase())
  const allowed = entry?.stores.filter((name) => available.includes(name)) ?? []
  const names = allowed.length ? allowed : available
  return names.map((name, index) => ({ name, preference: index + 1 }))
}

function preferredStore(ingredient: Ingredient, catalog: IngredientInfo[], chosen?: string, available = storeNames): string {
  const options = effectiveStores(ingredient, catalog, available)
  if (chosen && options.some((store) => store.name === chosen)) return chosen
  return [...options].sort((a, b) => a.preference - b.preference)[0]?.name ?? ''
}

function normalizeRecipes(source: Recipe[]): Recipe[] {
  return source.map((recipe) => ({
    ...recipe,
    name: repairFrenchText(recipe.name),
    category: repairFrenchText(recipe.category),
    types: recipe.types.map(repairFrenchText),
    ingredients: recipe.ingredients.map((ingredient) => {
      const seen = new Set<string>()
      const stores = ingredient.stores.flatMap((store) => {
        const name = normalizeStoreName(store.name)
        if (seen.has(name)) return []
        seen.add(name)
        return [{ ...store, name, preference: seen.size }]
      })
      return {
        ...ingredient,
        name: repairFrenchText(ingredient.name),
        unit: repairFrenchText(ingredient.unit),
        stores,
      }
    }),
    instructions: recipe.instructions.map(repairFrenchText),
  }))
}

function displayFrench(value: string): string {
  return legacyTextTranslations[value] ?? value
}

function displayFrenchUnit(unit: string, amount = 1): string {
  const singular = ({ pc: 'pièce', pcs: 'pièce', cans: 'boîte', can: 'boîte' })[unit] ?? unit
  if (singular === 'pièce' || singular === 'boîte' || singular === 'poignée' || singular === 'pincée') return amount > 1 ? `${singular}s` : singular
  return unit === 'tbsp' ? 'c. à soupe' : singular
}

function formatFrenchDate(date: string | Date, options: Intl.DateTimeFormatOptions): string {
  return new Date(date).toLocaleDateString('fr-FR', options)
}

function groceryListTitle(list: GroceryList): string {
  return list.name || `Liste de courses · ${formatFrenchDate(list.createdAt, { day: 'numeric', month: 'short' })}`
}

function readLists(): GroceryList[] {
  try {
    const stored = localStorage.getItem(storageKey)
    return stored ? normalizeGroceryLists(JSON.parse(stored) as GroceryList[]) : []
  } catch {
    return []
  }
}

function normalizeGroceryLists(lists: GroceryList[]): GroceryList[] {
  return lists.map((list) => ({
    ...list,
    name: repairFrenchText(list.name),
    items: list.items.map((item) => ({
      ...item,
      name: repairFrenchText(item.name),
      unit: repairFrenchText(item.unit),
      store: normalizeStoreName(item.store),
    })),
  }))
}

function readPlan(catalog = baseRecipes, ingredientCatalog: IngredientInfo[] = [], available = storeNames): PlanItem[] {
  try {
    const stored = localStorage.getItem(planStorageKey)
    if (!stored) return []
    const parsed = JSON.parse(stored) as PlanItem[]
    if (!Array.isArray(parsed)) return []
    return parsed.flatMap((item) => {
      const recipe = catalog.find((entry) => entry.id === item.recipeId)
      if (!recipe) return []
      const needs: Record<string, boolean> = {}
      const stores: Record<string, string> = {}
      recipe.ingredients.forEach((ingredient) => {
        const oldName = Object.entries(legacyTextTranslations).find(([, translated]) => translated === ingredient.name)?.[0] ?? ingredient.name
        const oldStateName = Object.keys({ ...item.needs, ...item.stores }).find((name) => repairFrenchText(name) === ingredient.name)
        needs[ingredient.name] = item.needs?.[ingredient.name] ?? item.needs?.[oldName] ?? (oldStateName ? item.needs?.[oldStateName] : undefined) ?? true
        const oldStore = item.stores?.[ingredient.name] ?? item.stores?.[oldName] ?? (oldStateName ? item.stores?.[oldStateName] : undefined)
        const translatedStore = oldStore ? normalizeStoreName(displayFrench(repairFrenchText(oldStore))) : ''
        stores[ingredient.name] = preferredStore(ingredient, ingredientCatalog, translatedStore, available)
      })
      return [{ ...item, needs, stores }]
    })
  } catch {
    return []
  }
}

function readStored<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) as T : fallback
  } catch {
    return fallback
  }
}

function getDefaultRecipeMetadata(): RecipeMetadata {
  return Object.fromEntries(baseRecipes.map((recipe) => [recipe.id, { rating: 0, lastCookedAt: null }]))
}

function formatQuantity(amount: number): string {
  return amount.toLocaleString('fr-FR', { maximumFractionDigits: 1 })
}

function sourceLabel(source: RecipeSource): string {
  return `${source.book}${source.page ? ` · page ${source.page}` : ''}`
}

function planIngredientAmount(item: PlanItem, recipe: Recipe, ingredient: Ingredient): number {
  return (item.ingredientAmounts?.[ingredient.name] ?? ingredient.amount) * item.servings / recipe.servings
}

function householdDue(item: HouseholdItem, now = new Date()): boolean {
  if (!item.lastBought) return true
  const date = new Date(`${item.lastBought}T12:00:00`)
  if (Number.isNaN(date.getTime())) return true
  if (item.frequencyUnit === 'months') {
    const day = date.getDate()
    date.setDate(1)
    date.setMonth(date.getMonth() + item.frequency)
    const end = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
    date.setDate(Math.min(day, end))
  } else date.setDate(date.getDate() + item.frequency * (item.frequencyUnit === 'weeks' ? 7 : 1))
  return date.toDateString() === now.toDateString() || date < now
}

function householdStores(item: HouseholdItem, available: string[]): string[] {
  const allowed = (item.stores ?? [item.store]).filter((name) => available.includes(name))
  return allowed.length ? allowed : available.slice(0, 1)
}

function householdStore(item: HouseholdItem, available: string[], chosen?: string): string {
  const allowed = householdStores(item, available)
  return chosen && allowed.includes(chosen) ? chosen : allowed.includes(item.store) ? item.store : allowed[0] ?? ''
}

function localDate(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function recipeImageUrl(recipe: Recipe): string | undefined {
  const source = recipe.source
  if (!source) return undefined
  const folder = recipeImageFolders[source.book]
  if (!folder || !source.image) return undefined
  return recipeImages[`../images recipes/${folder}/${source.image}`]
}

function confidenceInfo(confidence?: number): { className: string; text: string } | null {
  if (confidence === undefined) return null
  const percent = Math.round(confidence * 100)
  if (confidence >= 0.9) return { className: 'confidence-high', text: `Fiabilité ${percent} %` }
  if (confidence >= 0.8) return { className: 'confidence-medium', text: `Fiabilité ${percent} % · à vérifier` }
  return { className: 'confidence-low', text: `Fiabilité ${percent} % · à revérifier` }
}

function readFamilyConfig(): FamilyConfig | null {
  const saved = readStored<FamilyConfig | null>(familyConfigStorageKey, null)
  return saved?.accessCode ? { ...saved, projectUrl: supabaseProjectUrl, anonKey: supabasePublishableKey } : null
}

function normalizeSharedState(value: unknown): SharedAppState | null {
  if (!value || typeof value !== 'object') return null
  const candidate = value as Partial<SharedAppState>
  if (!Array.isArray(candidate.recipes) || !candidate.recipes.length || !Array.isArray(candidate.plan) || !Array.isArray(candidate.lists) || !Array.isArray(candidate.savedPlans)) return null
  return {
    recipes: normalizeRecipes(candidate.recipes),
    plan: candidate.plan,
    lists: normalizeGroceryLists(candidate.lists),
    savedPlans: candidate.savedPlans,
    recipeMetadata: { ...getDefaultRecipeMetadata(), ...(candidate.recipeMetadata ?? {}) },
    ingredientCatalog: Array.isArray(candidate.ingredientCatalog) ? candidate.ingredientCatalog : [],
    seededRecipeIds: Array.isArray(candidate.seededRecipeIds) ? candidate.seededRecipeIds : [],
    shops: Array.isArray(candidate.shops) && candidate.shops.length ? candidate.shops : defaultShops,
    householdItems: Array.isArray(candidate.householdItems) ? candidate.householdItems : householdDefaults,
  }
}

async function requestFamilyState(config: FamilyConfig, method: 'GET' | 'POST', state?: SharedAppState): Promise<RemoteFamilyState> {
  const projectUrl = config.projectUrl.trim().replace(/\/+$/, '')
  const response = await fetch(`${projectUrl}/functions/v1/family-state`, {
    method,
    headers: {
      apikey: config.anonKey.trim(),
      'Content-Type': 'application/json',
      'x-family-code': config.accessCode,
    },
    ...(method === 'POST' ? { body: JSON.stringify({ state }) } : {}),
  })
  const result = await response.json() as { state?: unknown; updatedAt?: string | null; error?: string; saved?: boolean }
  if (!response.ok) throw new Error(result.error ?? `Erreur de synchronisation (${response.status}).`)
  if (method === 'POST') return { state: null, updatedAt: result.updatedAt ?? new Date().toISOString() }
  return { state: normalizeSharedState(result.state), updatedAt: result.updatedAt ?? null }
}

function makePlanItem(recipeId = baseRecipes[0].id, catalog = baseRecipes, ingredientCatalog: IngredientInfo[] = [], available = storeNames): PlanItem {
  const recipe = catalog.find((item) => item.id === recipeId) ?? catalog[0]
  const stores: Record<string, string> = {}
  const needs: Record<string, boolean> = {}
  recipe.ingredients.forEach((ingredient) => {
    stores[ingredient.name] = preferredStore(ingredient, ingredientCatalog, undefined, available)
    needs[ingredient.name] = true
  })
  return { id: crypto.randomUUID(), recipeId, servings: recipe.servings, date: '', needs, stores }
}

function App() {
  const [page, setPage] = useState<'plan' | 'menuIngredients' | 'review' | 'lists' | 'detail' | 'recipes' | 'ingredients' | 'household' | 'shops'>('plan')
  const [initialData] = useState(readInitialRecipeData)
  const [recipes, setRecipes] = useState<Recipe[]>(initialData.recipes)
  const [storedCatalog, setStoredCatalog] = useState<IngredientInfo[]>(initialData.catalog)
  const ingredientCatalog = useMemo(() => completeCatalog(storedCatalog, recipes), [storedCatalog, recipes])
  const [seededRecipeIds, setSeededRecipeIds] = useState<string[]>(initialData.seededIds)
  const [plan, setPlan] = useState<PlanItem[]>(() => readPlan(initialData.recipes, initialData.catalog, readStored<Shop[]>(shopsStorageKey, defaultShops).map((shop) => shop.name)))
  const [lists, setLists] = useState<GroceryList[]>(readLists)
  const [savedPlans, setSavedPlans] = useState<SavedWeeklyPlan[]>(() => readStored(savedPlansStorageKey, []))
  const [shops, setShops] = useState<Shop[]>(() => readStored(shopsStorageKey, defaultShops))
  const [householdItems, setHouseholdItems] = useState<HouseholdItem[]>(() => readStored(householdStorageKey, householdDefaults))
  const [selectedHousehold, setSelectedHousehold] = useState<Record<string, boolean>>({})
  const [selectedHouseholdStores, setSelectedHouseholdStores] = useState<Record<string, string>>({})
  const [newShop, setNewShop] = useState({ name: '', address: '' })
  const [newHouseholdName, setNewHouseholdName] = useState('')
  const availableStoreNames = useMemo(() => shops.map((shop) => shop.name), [shops])
  const [renameDraft, setRenameDraft] = useState<{ kind: 'plan' | 'list'; id: string; name: string } | null>(null)
  const [recipeMetadata, setRecipeMetadata] = useState<RecipeMetadata>(() => ({ ...getDefaultRecipeMetadata(), ...readStored(recipeMetadataStorageKey, {}) }))
  const [familyConfig, setFamilyConfig] = useState<FamilyConfig | null>(readFamilyConfig)
  const [familyForm, setFamilyForm] = useState<FamilyConfig>(() => readFamilyConfig() ?? { projectUrl: supabaseProjectUrl, anonKey: supabasePublishableKey, accessCode: '' })
  const [familySettingsOpen, setFamilySettingsOpen] = useState(false)
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(() => readFamilyConfig() ? 'connecting' : 'local')
  const [syncError, setSyncError] = useState('')
  const [remoteReady, setRemoteReady] = useState(false)
  const [activeListId, setActiveListId] = useState<string | null>(null)
  const [openRecipeId, setOpenRecipeId] = useState<string | null>(null)
  const [expandedPlanItemId, setExpandedPlanItemId] = useState<string | null>(null)
  const [expandedSavedPlanId, setExpandedSavedPlanId] = useState<string | null>(null)
  const [recipeSearch, setRecipeSearch] = useState('')
  const [ingredientFilter, setIngredientFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [recipeSort, setRecipeSort] = useState('name-asc')
  const [recipeChoiceId, setRecipeChoiceId] = useState(recipes[0].id)
  const [recipeEditorOpen, setRecipeEditorOpen] = useState(false)
  const [editingRecipeId, setEditingRecipeId] = useState<string | null>(null)
  const [recipeDraft, setRecipeDraft] = useState<RecipeDraft>(() => ({ ...recipes[0], ingredients: recipes[0].ingredients.map((ingredient) => ({ ...ingredient, stores: [...ingredient.stores] })), instructions: [...recipes[0].instructions] }))
  const localSnapshotRef = useRef<SharedAppState>({ recipes, plan, lists, savedPlans, recipeMetadata, ingredientCatalog, seededRecipeIds, shops, householdItems })
  const lastUpdatedAtRef = useRef<string | null>(null)
  const skipNextPushRef = useRef(false)
  const [ingredientSearch, setIngredientSearch] = useState('')
  const [librarySearch, setLibrarySearch] = useState('')
  const [libraryBook, setLibraryBook] = useState('')
  const [libraryCheck, setLibraryCheck] = useState('')

  function applyRemoteState(remoteState: SharedAppState) {
    const seeded = applySeed(remoteState.recipes, remoteState.seededRecipeIds)
    const catalog = completeCatalog(remoteState.ingredientCatalog, seeded.recipes)
    skipNextPushRef.current = !seeded.changed && catalog === remoteState.ingredientCatalog
    setRecipes(seeded.recipes)
    setSeededRecipeIds(seeded.seededIds)
    setStoredCatalog(catalog)
    setPlan(remoteState.plan)
    setLists(remoteState.lists)
    setSavedPlans(remoteState.savedPlans)
    setRecipeMetadata(remoteState.recipeMetadata)
    setShops(remoteState.shops)
    setHouseholdItems(remoteState.householdItems)
  }

  useEffect(() => {
    localStorage.setItem(recipeStorageKey, JSON.stringify(recipes))
  }, [recipes])

  useEffect(() => {
    localStorage.setItem(catalogStorageKey, JSON.stringify(ingredientCatalog))
  }, [ingredientCatalog])

  useEffect(() => {
    localStorage.setItem(seededStorageKey, JSON.stringify(seededRecipeIds))
  }, [seededRecipeIds])

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(lists))
  }, [lists])

  useEffect(() => {
    localStorage.setItem(planStorageKey, JSON.stringify(plan))
  }, [plan])

  useEffect(() => {
    localStorage.setItem(savedPlansStorageKey, JSON.stringify(savedPlans))
  }, [savedPlans])

  useEffect(() => {
    localStorage.setItem(recipeMetadataStorageKey, JSON.stringify(recipeMetadata))
  }, [recipeMetadata])

  useEffect(() => {
    localStorage.setItem(shopsStorageKey, JSON.stringify(shops))
    localStorage.setItem(householdStorageKey, JSON.stringify(householdItems))
  }, [shops, householdItems])

  useEffect(() => {
    localSnapshotRef.current = { recipes, plan, lists, savedPlans, recipeMetadata, ingredientCatalog, seededRecipeIds, shops, householdItems }
  }, [recipes, plan, lists, savedPlans, recipeMetadata, ingredientCatalog, seededRecipeIds, shops, householdItems])

  useEffect(() => {
    const config = familyConfig
    if (!config) return
    const activeConfig: FamilyConfig = config

    let active = true

    async function connectAndPoll() {
      try {
        const remote = await requestFamilyState(activeConfig, 'GET')
        if (!active) return
        if (remote.state) {
          applyRemoteState(remote.state)
        } else {
          const initialized = await requestFamilyState(activeConfig, 'POST', localSnapshotRef.current)
          if (!active) return
          lastUpdatedAtRef.current = initialized.updatedAt
        }
        lastUpdatedAtRef.current = remote.updatedAt ?? lastUpdatedAtRef.current
        setRemoteReady(true)
        setSyncStatus('connected')

        const pollId = window.setInterval(async () => {
          try {
            const latest = await requestFamilyState(activeConfig, 'GET')
            if (!active || !latest.state || !latest.updatedAt || latest.updatedAt <= (lastUpdatedAtRef.current ?? '')) return
            lastUpdatedAtRef.current = latest.updatedAt
            applyRemoteState(latest.state)
            setSyncStatus('connected')
          } catch (error) {
            if (active) {
              setSyncError(error instanceof Error ? error.message : 'Synchronisation impossible.')
              setSyncStatus('error')
            }
          }
        }, 15000)
        return () => window.clearInterval(pollId)
      } catch (error) {
        if (active) {
          setSyncError(error instanceof Error ? error.message : 'Connexion à la base impossible.')
          setSyncStatus('error')
        }
      }
    }

    let stopPolling: (() => void) | undefined
    void connectAndPoll().then((cleanup) => { stopPolling = cleanup })
    return () => {
      active = false
      stopPolling?.()
    }
  }, [familyConfig])

  useEffect(() => {
    if (!familyConfig || !remoteReady) return
    if (skipNextPushRef.current) {
      skipNextPushRef.current = false
      return
    }
    const timeoutId = window.setTimeout(async () => {
      setSyncStatus('syncing')
      try {
        const result = await requestFamilyState(familyConfig, 'POST', localSnapshotRef.current)
        lastUpdatedAtRef.current = result.updatedAt
        setSyncError('')
        setSyncStatus('connected')
      } catch (error) {
        setSyncError(error instanceof Error ? error.message : 'Synchronisation impossible.')
        setSyncStatus('error')
      }
    }, 700)
    return () => window.clearTimeout(timeoutId)
  }, [recipes, plan, lists, savedPlans, recipeMetadata, ingredientCatalog, seededRecipeIds, shops, householdItems, familyConfig, remoteReady])

  function saveFamilyConnection(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextConfig = {
      projectUrl: supabaseProjectUrl,
      anonKey: supabasePublishableKey,
      accessCode: familyForm.accessCode.trim(),
    }
    if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(nextConfig.projectUrl) || !nextConfig.anonKey || nextConfig.accessCode.length < 16) {
      setSyncError('Vérifiez l’URL, la clé publique et utilisez un code familial d’au moins 16 caractères.')
      setSyncStatus('error')
      return
    }
    localStorage.setItem(familyConfigStorageKey, JSON.stringify(nextConfig))
    setRemoteReady(false)
    setSyncStatus('connecting')
    setSyncError('')
    setFamilyConfig(nextConfig)
    setFamilySettingsOpen(false)
  }

  const activeList = lists.find((list) => list.id === activeListId)
  const selectedRecipeCount = plan.filter((item) => item.recipeId).length
  const totalTime = plan.reduce((sum, item) => sum + (recipes.find((recipe) => recipe.id === item.recipeId)?.time ?? 0), 0)
  const recipeTypes = [...new Set(recipes.flatMap((recipe) => recipe.types))].sort()
  const recipeIngredients = [...new Set(recipes.flatMap((recipe) => recipe.ingredients.map((ingredient) => ingredient.name)))].sort()
  const visibleRecipes = useMemo(() => {
    const search = recipeSearch.trim().toLocaleLowerCase()
    const filtered = recipes.filter((recipe) => {
      const matchesSearch = !search || recipe.name.toLocaleLowerCase().includes(search) || recipe.types.some((type) => type.toLocaleLowerCase().includes(search))
      const matchesIngredient = !ingredientFilter || recipe.ingredients.some((ingredient) => ingredient.name === ingredientFilter)
      const matchesType = !typeFilter || recipe.types.includes(typeFilter)
      return matchesSearch && matchesIngredient && matchesType
    })
    return filtered.sort((a, b) => {
      if (recipeSort === 'name-desc') return b.name.localeCompare(a.name)
      if (recipeSort === 'rating-desc') return (recipeMetadata[b.id]?.rating ?? 0) - (recipeMetadata[a.id]?.rating ?? 0) || a.name.localeCompare(b.name)
      if (recipeSort === 'rating-asc') return (recipeMetadata[a.id]?.rating ?? 0) - (recipeMetadata[b.id]?.rating ?? 0) || a.name.localeCompare(b.name)
      if (recipeSort === 'cooked-newest') return (recipeMetadata[b.id]?.lastCookedAt ?? '').localeCompare(recipeMetadata[a.id]?.lastCookedAt ?? '') || a.name.localeCompare(b.name)
      if (recipeSort === 'cooked-oldest') return (recipeMetadata[a.id]?.lastCookedAt ?? '').localeCompare(recipeMetadata[b.id]?.lastCookedAt ?? '') || a.name.localeCompare(b.name)
      return a.name.localeCompare(b.name)
    })
  }, [ingredientFilter, recipeMetadata, recipeSearch, recipeSort, recipes, typeFilter])

  const groupedIngredients = useMemo(() => {
    const grouped = new Map<string, GroceryItem>()
    plan.forEach((planItem) => {
      const recipe = recipes.find((item) => item.id === planItem.recipeId)
      if (!recipe) return
      recipe.ingredients.forEach((ingredient) => {
        if (!planItem.needs[ingredient.name]) return
        const store = preferredStore(ingredient, ingredientCatalog, planItem.stores[ingredient.name], availableStoreNames)
        const key = `${ingredient.name.toLowerCase()}|${ingredient.unit}|${store}`
        const amount = planIngredientAmount(planItem, recipe, ingredient)
        const existing = grouped.get(key)
        if (existing) existing.amount += amount
        else grouped.set(key, { id: key, name: ingredient.name, amount, unit: ingredient.unit, store, checked: false })
      })
    })
    return [...grouped.values()].sort((a, b) => a.store.localeCompare(b.store) || a.name.localeCompare(b.name))
  }, [plan, recipes, ingredientCatalog, availableStoreNames])

  function updatePlan(id: string, update: Partial<PlanItem>) {
    setPlan((items) => items.map((item) => item.id === id ? { ...item, ...update } : item))
  }

  function addRecipe(recipeId: string) {
    setPlan((items) => [...items, makePlanItem(recipeId, recipes, ingredientCatalog, availableStoreNames)])
    setRecipeChoiceId(recipeId)
  }

  function openRecipeEditor(recipe?: Recipe) {
    const source = recipe ?? { id: '', name: '', category: 'NOUVELLE RECETTE', types: ['Végétarien'], time: 30, servings: 2, ingredients: [{ name: '', amount: 1, unit: 'g', stores: [] }], instructions: [''] }
    setEditingRecipeId(recipe?.id ?? null)
    setRecipeDraft({ ...source, ingredients: source.ingredients.map((ingredient) => ({ ...ingredient, stores: [...ingredient.stores] })), instructions: [...source.instructions] })
    setRecipeEditorOpen(true)
  }

  function saveRecipe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const previous = editingRecipeId ? recipes.find((recipe) => recipe.id === editingRecipeId) : undefined
    const cleaned: Recipe = {
      id: editingRecipeId ?? crypto.randomUUID(),
      name: recipeDraft.name.trim() || 'Recette sans nom',
      category: recipeDraft.category.trim() || 'RECETTE PERSONNELLE',
      types: recipeDraft.types.filter(Boolean),
      time: Math.max(1, Number(recipeDraft.time) || 1),
      servings: Math.max(1, Number(recipeDraft.servings) || 1),
      ingredients: recipeDraft.ingredients.filter((ingredient) => ingredient.name.trim()).map((ingredient) => ({ ...ingredient, name: ingredient.name.trim(), amount: Number(ingredient.amount) || 0, stores: ingredient.stores })),
      instructions: recipeDraft.instructions.map((instruction) => instruction.trim()).filter(Boolean),
      ...(recipeDraft.source?.book?.trim() || recipeDraft.source?.page ? { source: { ...recipeDraft.source, book: recipeDraft.source.book.trim(), page: recipeDraft.source.page ? Number(recipeDraft.source.page) : null } } : {}),
    }
    setRecipes((current) => editingRecipeId ? current.map((recipe) => recipe.id === editingRecipeId ? cleaned : recipe) : [...current, cleaned])
    if (previous && editingRecipeId) {
      const oldIngredients = previous.ingredients
      setPlan((current) => current.map((item) => {
        if (item.recipeId !== editingRecipeId) return item
        const nextNeeds: Record<string, boolean> = {}
        const nextStores: Record<string, string> = {}
        cleaned.ingredients.forEach((ingredient, index) => {
          const oldIngredient = oldIngredients[index]
          const previousName = oldIngredient?.name ?? ingredient.name
          nextNeeds[ingredient.name] = item.needs[ingredient.name] ?? item.needs[previousName] ?? true
          const selectedStore = item.stores[ingredient.name] ?? item.stores[previousName]
          nextStores[ingredient.name] = preferredStore(ingredient, ingredientCatalog, selectedStore, availableStoreNames)
        })
        return { ...item, needs: nextNeeds, stores: nextStores }
      }))
    }
    setRecipeChoiceId(cleaned.id)
    setRecipeEditorOpen(false)
  }

  function deleteRecipe(recipeId: string) {
    if (recipes.length <= 1) {
      window.alert('Conservez au moins une recette dans le carnet.')
      return
    }
    if (!window.confirm('Supprimer cette recette du carnet ?')) return
    setRecipes((current) => current.filter((recipe) => recipe.id !== recipeId))
    setPlan((current) => current.filter((item) => item.recipeId !== recipeId))
  }

  function toggleGroceryItem(listId: string, itemId: string) {
    setLists((current) => current.map((list) => list.id === listId ? {
      ...list,
      items: list.items.map((item) => item.id === itemId ? { ...item, checked: !item.checked } : item),
    } : list))
  }

  function renameSavedItem(kind: 'plan' | 'list', id: string, currentName: string) {
    setRenameDraft({ kind, id, name: currentName })
  }

  function saveSavedItemName() {
    const name = renameDraft?.name.trim()
    if (!renameDraft || !name) return
    if (renameDraft.kind === 'plan') setSavedPlans((current) => current.map((entry) => entry.id === renameDraft.id ? { ...entry, name } : entry))
    else setLists((current) => current.map((entry) => entry.id === renameDraft.id ? { ...entry, name } : entry))
    setRenameDraft(null)
  }

  function saveGroceryList() {
    const now = new Date()
    const timestamp = now.toISOString()
    const nextList: GroceryList = {
      id: crypto.randomUUID(),
      name: `Liste de courses · ${formatFrenchDate(now, { day: 'numeric', month: 'short' })}`,
      createdAt: timestamp,
      items: [...groupedIngredients.map((item) => ({ ...item, id: crypto.randomUUID() })), ...householdItems.filter((item) => selectedHousehold[item.id]).map((item) => ({ id: crypto.randomUUID(), name: item.name, amount: item.amount, unit: item.unit, store: householdStore(item, availableStoreNames, selectedHouseholdStores[item.id]), checked: false }))],
    }
    const nextSavedPlan: SavedWeeklyPlan = {
      id: crypto.randomUUID(),
      name: `Menu de la semaine · ${formatFrenchDate(now, { day: 'numeric', month: 'long', year: 'numeric' })}`,
      createdAt: timestamp,
      items: JSON.parse(JSON.stringify(plan)) as PlanItem[],
    }
    if (nextList.items.length) setLists((current) => [nextList, ...current])
    setHouseholdItems((current) => current.map((item) => selectedHousehold[item.id] ? { ...item, lastBought: localDate(now) } : item))
    setSavedPlans((current) => [nextSavedPlan, ...current])
    setRecipeMetadata((current) => {
      const updated = { ...current }
      plan.forEach((item) => {
        updated[item.recipeId] = { rating: updated[item.recipeId]?.rating ?? 0, lastCookedAt: timestamp }
      })
      return updated
    })
    if (nextList.items.length) {
      setActiveListId(nextList.id)
      setPage('detail')
    } else setPage('plan')
  }

  function setRecipeRating(recipeId: string, rating: number) {
    setRecipeMetadata((current) => ({
      ...current,
      [recipeId]: { rating, lastCookedAt: current[recipeId]?.lastCookedAt ?? null },
    }))
  }

  const ingredientUsage = useMemo(() => {
    const usage = new Map<string, number>()
    recipes.forEach((recipe) => recipe.ingredients.forEach((ingredient) => {
      const key = ingredient.name.toLowerCase()
      usage.set(key, (usage.get(key) ?? 0) + 1)
    }))
    return usage
  }, [recipes])
  const visibleCatalog = ingredientCatalog.filter((entry) => !ingredientSearch.trim() || entry.name.toLowerCase().includes(ingredientSearch.trim().toLowerCase()))

  function updateCatalogEntry(name: string, update: Partial<IngredientInfo>) {
    setStoredCatalog(ingredientCatalog.map((entry) => entry.name === name ? { ...entry, ...update } : entry))
  }

  function toggleCatalogStore(entry: IngredientInfo, store: string, checked: boolean) {
    updateCatalogEntry(entry.name, { stores: availableStoreNames.filter((name) => name === store ? checked : entry.stores.includes(name)) })
  }

  const libraryBooks = [...new Set(recipes.flatMap((recipe) => recipe.source?.book ? [recipe.source.book] : []))].sort((a, b) => a.localeCompare(b, 'fr'))
  const libraryRecipes = recipes.filter((recipe) => {
    const search = librarySearch.trim().toLocaleLowerCase()
    const confidence = recipe.source?.confidence
    return (!search || recipe.name.toLocaleLowerCase().includes(search) || recipe.types.some((type) => type.toLocaleLowerCase().includes(search)) || recipe.category.toLocaleLowerCase().includes(search))
      && (!libraryBook || recipe.source?.book === libraryBook)
      && (!libraryCheck || (libraryCheck === 'check' ? confidence !== undefined && confidence < 0.9 : confidence === undefined || confidence >= 0.9))
  })

  const nav = [
    { id: 'plan', label: 'Menus de la semaine', count: savedPlans.length },
    { id: 'lists', label: 'Listes de courses', count: lists.length },
    { id: 'recipes', label: 'Recettes', count: recipes.length },
    { id: 'ingredients', label: 'Ingrédients', count: ingredientCatalog.length },
    { id: 'household', label: 'Achats réguliers', count: householdItems.length },
    { id: 'shops', label: 'Magasins', count: shops.length },
  ] as const

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#plan" onClick={() => setPage('plan')} aria-label="Accueil Recettes générateur">
          <span className="brand-mark">R<span>G</span></span>
          <span className="brand-name">recettes <i>générateur</i></span>
        </a>
        <div className="side-label">MA CUISINE</div>
        <nav className="main-nav" aria-label="Navigation principale">
          {nav.map((item) => (
            <button key={item.id} className={`nav-item ${page === item.id || (item.id === 'plan' && (page === 'review' || page === 'menuIngredients')) || (item.id === 'lists' && page === 'detail') ? 'active' : ''}`} onClick={() => setPage(item.id)}>
              <span className={`nav-mark mark-${item.id}`} aria-hidden="true">{item.id === 'plan' ? '◷' : item.id === 'lists' ? '☷' : item.id === 'ingredients' ? '✶' : '▤'}</span>
              <span>{item.label}</span>
              <span className="nav-count">{item.count}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-note">
          <span className="note-spark">✳</span>
          <p>Un peu plus d’intention.<br />Un peu moins de gaspillage.</p>
        </div>
        <div className="profile-row"><span className="profile-avatar">C</span><span><b>Mon carnet de cuisine</b><small>Espace local</small></span><span className="profile-dots">···</span></div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumbs">MA CUISINE <span>/</span> {page === 'plan' || page === 'menuIngredients' || page === 'review' ? 'MENUS DE LA SEMAINE' : page === 'lists' || page === 'detail' ? 'LISTES DE COURSES' : page === 'ingredients' ? 'INGRÉDIENTS' : page === 'household' ? 'ACHATS RÉGULIERS' : page === 'shops' ? 'MAGASINS' : 'RECETTES'}</div>
          <div className="topbar-right"><button className={`family-status status-${syncStatus}`} onClick={() => { setFamilyForm(familyConfig ?? familyForm); setFamilySettingsOpen(true) }}><i />{syncStatus === 'local' ? 'DONNÉES LOCALES' : syncStatus === 'connecting' ? 'CONNEXION…' : syncStatus === 'syncing' ? 'SYNCHRONISATION…' : syncStatus === 'error' ? 'ERREUR DE SYNCHRO' : 'FAMILLE SYNCHRONISÉE'}</button><span className="top-date">{todayLabel}</span></div>
        </header>

        {page === 'plan' && <section className="workspace">
          <div className="page-heading">
            <div><p className="eyebrow">BIEN COMMENCER LA SEMAINE</p><h1>Au menu cette semaine<span>.</span></h1><p className="heading-sub">Choisissez vos recettes, nous préparons la liste de courses.</p></div>
            <div className="week-picker"><span className="calendar-icon">▦</span><span><small>MENU DE</small><b>Cette semaine</b></span><span className="chevron">⌄</span></div>
          </div>
          <div className="summary-strip"><div><span className="summary-number">{String(selectedRecipeCount).padStart(2, '0')}</span><span>recettes prévues</span></div><i /><div><span className="summary-number">{totalTime}</span><span>min en cuisine</span></div><div className="summary-spacer"/><span className="summary-caption">Les dates sont facultatives : cuisinez quand cela vous arrange.</span></div>

          <div className="section-heading"><div><p className="eyebrow">VOTRE MENU</p><h2>Composez la semaine, un plat à la fois</h2></div></div>
          <div className="recipe-discovery">
            <label className="recipe-search"><span aria-hidden="true">⌕</span><input aria-label="Rechercher des recettes" placeholder="Rechercher une recette…" value={recipeSearch} onChange={(event) => setRecipeSearch(event.target.value)} /></label>
            <select aria-label="Filtrer par ingrédient" value={ingredientFilter} onChange={(event) => setIngredientFilter(event.target.value)}><option value="">Tous les ingrédients</option>{recipeIngredients.map((ingredient) => <option key={ingredient}>{ingredient}</option>)}</select>
            <select aria-label="Filtrer par type de recette" value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}><option value="">Tous les types et cuisines</option>{recipeTypes.map((type) => <option key={type}>{type}</option>)}</select>
            <select aria-label="Trier les recettes" value={recipeSort} onChange={(event) => setRecipeSort(event.target.value)}><option value="name-asc">Nom · A à Z</option><option value="name-desc">Nom · Z à A</option><option value="rating-desc">Mieux notées</option><option value="rating-asc">Moins bien notées</option><option value="cooked-newest">Cuisinées récemment</option><option value="cooked-oldest">Pas cuisinées récemment</option></select>
            <button className="surprise-button" onClick={() => addRecipe(recipes[Math.floor(Math.random() * recipes.length)].id)}>✳ <span>Surprenez-moi</span></button>
            <div className="recipe-add-row"><select aria-label="Choisir une recette à ajouter" value={visibleRecipes.some((recipe) => recipe.id === recipeChoiceId) ? recipeChoiceId : (visibleRecipes[0]?.id ?? '')} onChange={(event) => setRecipeChoiceId(event.target.value)} disabled={!visibleRecipes.length}><option value="" disabled>Choisir une recette à ajouter</option>{visibleRecipes.map((recipe) => <option key={recipe.id} value={recipe.id}>{recipe.name}</option>)}</select><button className="text-button" disabled={!visibleRecipes.length} onClick={() => addRecipe(visibleRecipes.find((recipe) => recipe.id === recipeChoiceId)?.id ?? visibleRecipes[0].id)}><span>+</span> Ajouter la recette</button></div>
            {!visibleRecipes.length && <p className="no-recipes-found">Aucune recette ne correspond à ces filtres.</p>}
          </div>
          <div className="section-heading menu-heading"><div><p className="eyebrow">CETTE SEMAINE</p><h2>{selectedRecipeCount} {selectedRecipeCount === 1 ? 'recette prévue' : 'recettes prévues'}</h2></div><span className="collapse-hint">Sélectionnez une recette pour afficher ses détails</span></div>
          <div className="recipe-plan-list">
            {!plan.length && <div className="archive-empty">Aucune recette pour l’instant. Choisissez une recette ci-dessus pour composer votre menu.</div>}
            {plan.map((item, index) => {
              const recipe = recipes.find((entry) => entry.id === item.recipeId) ?? recipes[0]
              const isExpanded = expandedPlanItemId === item.id
              return <article className="plan-card" key={item.id}>
                <div className="plan-card-heading">
                  <button className="plan-card-toggle" aria-expanded={isExpanded} onClick={() => setExpandedPlanItemId(isExpanded ? null : item.id)}><span className="recipe-index">{String(index + 1).padStart(2, '0')}</span><span className="plan-recipe-name"><small>{recipe.category} · {recipe.types.join(' / ')}</small><b>{recipe.name}</b><span>◷ &nbsp;{recipe.time} min <i>·</i> {item.servings} portions <i>·</i> {item.date ? formatFrenchDate(`${item.date}T12:00:00`, { weekday: 'short', day: 'numeric', month: 'short' }) : 'Date à définir'}</span></span><span className="chevron">{isExpanded ? '⌃' : '⌄'}</span></button>
                  <button className="remove-button" title="Supprimer la recette" aria-label={`Supprimer ${recipe.name}`} onClick={() => { setPlan((items) => items.filter((entry) => entry.id !== item.id)); if (isExpanded) setExpandedPlanItemId(null) }}>×</button>
                </div>
                {isExpanded && <>
                <div className="plan-card-controls"><label className="date-field"><span className="eyebrow">À CUISINER LE <em>· FACULTATIF</em></span><input aria-label="Date de cuisson facultative" type="date" value={item.date} onChange={(event) => updatePlan(item.id, { date: event.target.value })} /></label><div className="serving-row"><span className="serving-label">PORTIONS</span><div className="stepper"><button aria-label="Diminuer le nombre de portions" onClick={() => updatePlan(item.id, { servings: Math.max(1, item.servings - 1) })}>−</button><span>{item.servings}</span><button aria-label="Augmenter le nombre de portions" onClick={() => updatePlan(item.id, { servings: item.servings + 1 })}>+</button></div><span className="serving-hint">Les quantités s’adaptent automatiquement</span></div></div>
                <div className="ingredients-table-wrap plan-ingredients"><table className="ingredients-table"><thead><tr><th>INGRÉDIENT</th><th className="amount-col">QUANTITÉ</th></tr></thead><tbody>{recipe.ingredients.map((ingredient) => {
                  const amount = planIngredientAmount(item, recipe, ingredient)
                  const displayAmount = Number(amount.toFixed(4))
                  const adjusted = item.ingredientAmounts?.[ingredient.name] !== undefined
                  return <tr key={ingredient.name}><td className="ingredient-name">{ingredient.name}</td><td className="quantity"><div className="plan-quantity"><input key={`${item.id}-${ingredient.name}-${displayAmount}`} type="number" min="0" step="any" defaultValue={displayAmount} aria-label={`Quantité de ${ingredient.name} pour ${recipe.name}`} onBlur={(event) => { const value = event.currentTarget.valueAsNumber; if (Number.isFinite(value) && value >= 0) updatePlan(item.id, { ingredientAmounts: { ...item.ingredientAmounts, [ingredient.name]: value * recipe.servings / item.servings } }); else event.currentTarget.value = String(displayAmount) }} onKeyDown={(event) => { if (event.key === 'Enter') event.currentTarget.blur() }} /><span>{displayFrenchUnit(ingredient.unit, amount)}</span>{adjusted && <button className="quantity-reset" type="button" title="Rétablir la quantité d’origine" aria-label={`Rétablir la quantité de ${ingredient.name}`} onClick={() => { const amounts = { ...item.ingredientAmounts }; delete amounts[ingredient.name]; updatePlan(item.id, { ingredientAmounts: amounts }) }}>↺</button>}</div></td></tr>
                })}</tbody></table></div>
                {recipe.source && <p className="source-line">Source : {sourceLabel(recipe.source)}</p>}
                </>}
              </article>
            })}
          </div>
          <div className="finish-row"><span>{plan.length ? <><b>{plan.length} {plan.length === 1 ? 'recette' : 'recettes'}</b> au menu</> : 'Ajoutez au moins une recette pour continuer'}</span><button className="primary-button" disabled={!plan.length} onClick={() => setPage('menuIngredients')}>Choisir les ingrédients <span>→</span></button></div>

          <div className="saved-weekly-plans"><div className="section-heading"><div><p className="eyebrow">VOTRE HISTORIQUE</p><h2>Menus précédents</h2></div><span className="collapse-hint">Enregistrés à la confirmation de la liste de courses</span></div>
            {savedPlans.length ? <div className="weekly-plan-archive">{savedPlans.map((savedPlan) => <article className="weekly-plan-entry" key={savedPlan.id}><div className="weekly-plan-entry-head"><button className="weekly-plan-toggle" aria-expanded={expandedSavedPlanId === savedPlan.id} onClick={() => setExpandedSavedPlanId(expandedSavedPlanId === savedPlan.id ? null : savedPlan.id)}><span className="list-icon">◷</span><span><b>{savedPlan.name || `Menu de la semaine · ${formatFrenchDate(savedPlan.createdAt, { day: 'numeric', month: 'long', year: 'numeric' })}`}</b><small>{formatFrenchDate(savedPlan.createdAt, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · {savedPlan.items.length} recettes</small></span><span className="chevron">{expandedSavedPlanId === savedPlan.id ? '⌃' : '⌄'}</span></button><button className="delete-button" aria-label={`Renommer ${savedPlan.name}`} title="Renommer ce menu" onClick={() => renameSavedItem('plan', savedPlan.id, savedPlan.name)}>✎</button><button className="delete-button" aria-label={`Supprimer le menu du ${formatFrenchDate(savedPlan.createdAt, { day: 'numeric', month: 'long' })}`} title="Supprimer ce menu" onClick={() => setSavedPlans((current) => current.filter((entry) => entry.id !== savedPlan.id))}>×</button></div>{expandedSavedPlanId === savedPlan.id && <div className="weekly-plan-recipes">{savedPlan.items.map((savedItem) => {const savedRecipe = recipes.find((entry) => entry.id === savedItem.recipeId); if (!savedRecipe) return null; return <div className="weekly-plan-recipe" key={savedItem.id}><span>{savedItem.date ? formatFrenchDate(`${savedItem.date}T12:00:00`, { weekday: 'short', day: 'numeric', month: 'short' }) : 'Date à définir'}</span><b>{savedRecipe.name}</b><small>{savedItem.servings} portions</small><button className="text-button" onClick={() => { setOpenRecipeId(savedRecipe.id); setPage('recipes') }}>Voir la recette</button></div>})}</div>}</article>)}</div> : <div className="archive-empty">Vos menus confirmés apparaîtront ici pour vous rappeler les plats prévus.</div>}
          </div>
        </section>}

        {page === 'menuIngredients' && <section className="workspace">
          <button className="back-link" onClick={() => setPage('plan')}>← &nbsp;Retour au menu</button>
          <div className="page-heading"><div><p className="eyebrow">ÉTAPE 2 · INGRÉDIENTS</p><h1>Les ingrédients <span>de votre menu.</span></h1><p className="heading-sub">Décochez ce que vous avez déjà et choisissez le magasin de chaque ingrédient.</p></div><div className="review-count"><b>{groupedIngredients.length}</b><span>articles à acheter</span></div></div>
          {plan.length > 0 && <div className="review-actions"><button className="secondary-button" onClick={() => { const select = !plan.every((item) => { const recipe = recipes.find((entry) => entry.id === item.recipeId); return recipe && recipe.ingredients.every((ingredient) => item.needs[ingredient.name]) }); setPlan((current) => current.map((item) => { const recipe = recipes.find((entry) => entry.id === item.recipeId); return recipe ? { ...item, needs: Object.fromEntries(recipe.ingredients.map((ingredient) => [ingredient.name, select])) } : item })) }}>{plan.every((item) => { const recipe = recipes.find((entry) => entry.id === item.recipeId); return recipe && recipe.ingredients.every((ingredient) => item.needs[ingredient.name]) }) ? 'Tout désélectionner' : 'Tout sélectionner'}</button></div>}
          {plan.length ? <div className="recipe-plan-list">
            {plan.map((item) => {
              const recipe = recipes.find((entry) => entry.id === item.recipeId)
              if (!recipe) return null
              return <article className="plan-card" key={item.id}>
                <div className="plan-card-heading"><div className="plan-card-toggle"><span className="plan-recipe-name"><small>{recipe.category} · {recipe.types.join(' / ')}</small><b>{recipe.name}</b><span>{item.servings} portions{recipe.source ? ` · ${sourceLabel(recipe.source)}` : ''}</span></span></div></div>
                <div className="ingredients-table-wrap"><table className="ingredients-table"><thead><tr><th className="need-col">À ACHETER</th><th>INGRÉDIENT</th><th className="amount-col">QUANTITÉ</th><th className="store-col">MAGASIN PRÉFÉRÉ</th></tr></thead><tbody>
                  {recipe.ingredients.map((ingredient) => {
                    const amount = planIngredientAmount(item, recipe, ingredient)
                    const options = [...effectiveStores(ingredient, ingredientCatalog, availableStoreNames)].sort((a, b) => a.preference - b.preference)
                    return <tr key={ingredient.name} className={item.needs[ingredient.name] ? '' : 'not-needed'}><td><input aria-label={`Ajouter ${ingredient.name} à la liste de courses`} type="checkbox" checked={!!item.needs[ingredient.name]} onChange={(event) => updatePlan(item.id, { needs: { ...item.needs, [ingredient.name]: event.target.checked } })} /></td><td className="ingredient-name">{ingredient.name}</td><td className="quantity">{formatQuantity(amount)} <span>{displayFrenchUnit(ingredient.unit, amount)}</span></td><td><select className="store-select" aria-label={`Magasin pour ${ingredient.name}`} value={preferredStore(ingredient, ingredientCatalog, item.stores[ingredient.name], availableStoreNames)} onChange={(event) => updatePlan(item.id, { stores: { ...item.stores, [ingredient.name]: event.target.value } })}>{options.map((store) => <option key={store.name} value={store.name}>{store.name}{store.preference === 1 ? ' · préféré' : ''}</option>)}</select></td></tr>
                  })}
                </tbody></table></div>
              </article>
            })}
          </div> : <div className="empty-state"><h2>Votre menu est vide</h2><p>Ajoutez au moins une recette pour choisir les ingrédients.</p><button className="primary-button" onClick={() => setPage('plan')}>Choisir des recettes <span>→</span></button></div>}
          <div className="review-actions"><button className="secondary-button" onClick={() => setPage('plan')}>← &nbsp;Retour au menu</button><button className="primary-button" disabled={!plan.length} onClick={() => { setSelectedHousehold(Object.fromEntries(householdItems.map((item) => [item.id, householdDue(item)]))); setPage('review') }}>Vérifier les courses <span>→</span></button></div>
        </section>}

        {page === 'review' && <section className="workspace review-workspace">
          <button className="back-link" onClick={() => setPage('menuIngredients')}>← &nbsp;Retour aux ingrédients</button>
          <div className="page-heading"><div><p className="eyebrow">DERNIÈRE VÉRIFICATION</p><h1>Vos courses, <span>bien organisées.</span></h1><p className="heading-sub">Les ingrédients identiques sont regroupés par magasin.</p></div><div className="review-count"><b>{groupedIngredients.length}</b><span>articles à acheter</span></div></div>
          <div className="review-list">{[...new Set(groupedIngredients.map((item) => item.store))].map((store) => <section className="store-group" key={store}><div className="store-group-heading"><span className="store-pin">⌖</span><h2>{displayFrench(store)}</h2><span>{groupedIngredients.filter((item) => item.store === store).length} ARTICLES</span></div>{groupedIngredients.filter((item) => item.store === store).map((item) => <div className="review-item" key={item.id}><span>{displayFrench(item.name)}</span><b>{formatQuantity(item.amount)} <small>{displayFrenchUnit(item.unit, item.amount)}</small></b></div>)}</section>)}</div>
          <section className="recurring-review"><div className="section-heading"><h2>Achats réguliers</h2><div className="recurring-actions"><button className="text-button" onClick={() => setSelectedHousehold(Object.fromEntries(householdItems.map((item) => [item.id, !householdItems.every((entry) => selectedHousehold[entry.id])]))) }>{householdItems.every((item) => selectedHousehold[item.id]) ? 'Tout désélectionner' : 'Tout sélectionner'}</button><button className="text-button" onClick={() => setSelectedHousehold({})}>Tout décocher</button><button className="text-button" onClick={() => setPage('household')}>Gérer les articles</button></div></div>{householdItems.map((item) => <div className="recurring-row" key={item.id}><label><input type="checkbox" checked={!!selectedHousehold[item.id]} onChange={(event) => setSelectedHousehold((current) => ({ ...current, [item.id]: event.target.checked }))} /> <span>{item.name}</span></label><small>{formatQuantity(item.amount)} {item.unit}</small><select className="store-select" aria-label={`Magasin pour ${item.name}`} value={householdStore(item, availableStoreNames, selectedHouseholdStores[item.id])} onChange={(event) => setSelectedHouseholdStores((current) => ({ ...current, [item.id]: event.target.value }))}>{householdStores(item, availableStoreNames).map((store) => <option key={store} value={store}>{store}{store === item.store ? ' · préféré' : ''}</option>)}</select></div>)}</section>
          <div className="review-actions"><button className="secondary-button" onClick={() => setPage('menuIngredients')}>← &nbsp;Retour aux ingrédients</button><button className="primary-button" onClick={saveGroceryList}>{groupedIngredients.length || householdItems.some((item) => selectedHousehold[item.id]) ? 'Confirmer et créer la liste' : 'Enregistrer le menu'} <span>→</span></button></div>
        </section>}

        {page === 'lists' && <section className="workspace"><div className="page-heading"><div><p className="eyebrow">PRÊTES POUR VOS COURSES</p><h1>Vos listes de <span>courses.</span></h1><p className="heading-sub">Vos listes confirmées sont enregistrées dans ce navigateur.</p></div><button className="secondary-button" onClick={() => setPage('plan')}>+ &nbsp;Préparer un menu</button></div>
          {lists.length ? <div className="saved-lists">{lists.map((list) => <article className="saved-list-row" key={list.id}><button className="saved-list-open" onClick={() => { setActiveListId(list.id); setPage('detail') }}><span className="list-icon">☷</span><span><b>{groceryListTitle(list)}</b><small>{formatFrenchDate(list.createdAt, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</small></span><span className="saved-list-stats">{list.items.length} articles · {list.items.filter((item) => item.checked).length} cochés</span><span className="chevron">→</span></button><button className="delete-button" aria-label={`Renommer ${groceryListTitle(list)}`} title="Renommer la liste" onClick={() => renameSavedItem('list', list.id, groceryListTitle(list))}>✎</button><button className="delete-button" aria-label={`Supprimer ${groceryListTitle(list)}`} title="Supprimer la liste" onClick={() => setLists((current) => current.filter((entry) => entry.id !== list.id))}>×</button></article>)}</div> : <div className="empty-state"><span>☷</span><h2>Pas encore de liste</h2><p>Confirmez un menu de la semaine pour créer votre première liste de courses.</p><button className="primary-button" onClick={() => setPage('plan')}>Préparer un menu <span>→</span></button></div>}
        </section>}

        {page === 'detail' && activeList && <section className="workspace"><button className="back-link" onClick={() => setPage('lists')}>← &nbsp;Toutes les listes</button><div className="page-heading"><div><p className="eyebrow">{formatFrenchDate(activeList.createdAt, { weekday: 'long', day: 'numeric', month: 'long' }).toLocaleUpperCase('fr-FR')}</p><h1>{groceryListTitle(activeList)}</h1><p className="heading-sub">Cochez les articles au fil de vos achats. Ils passeront en bas de la liste.</p></div><div className="review-count"><b>{activeList.items.filter((item) => !item.checked).length}</b><span>articles restants</span></div></div>
          <div className="shopping-list">{[...new Set(activeList.items.map((item) => item.store))].map((store) => {const storeItems = activeList.items.filter((item) => item.store === store).sort((a, b) => Number(a.checked) - Number(b.checked) || a.name.localeCompare(b.name)); return <section className="shop-store-group" key={store}><div className="store-group-heading"><span className="store-pin">⌖</span><h2>{displayFrench(store)}</h2><span>{storeItems.filter((item) => !item.checked).length} À ACHETER</span></div>{storeItems.map((item) => <label className={`shopping-item ${item.checked ? 'is-checked' : ''}`} key={item.id}><input type="checkbox" checked={item.checked} onChange={() => toggleGroceryItem(activeList.id, item.id)} aria-label={`${displayFrench(item.name)} : ${item.checked ? 'acheté' : 'à acheter'}`} /><span className="shopping-name">{displayFrench(item.name)}</span><span className="shopping-amount">{formatQuantity(item.amount)} {displayFrenchUnit(item.unit, item.amount)}</span></label>)}</section>})}</div>
        </section>}

        {page === 'detail' && !activeList && <section className="workspace"><div className="empty-state"><h2>Liste introuvable</h2><button className="primary-button" onClick={() => setPage('lists')}>Voir toutes les listes <span>→</span></button></div></section>}

        {page === 'shops' && <section className="workspace">
          <div className="page-heading"><div><p className="eyebrow">PRÉFÉRENCES</p><h1>Vos <span>magasins.</span></h1></div></div>
          <form className="settings-add" onSubmit={(event) => { event.preventDefault(); const name = newShop.name.trim(); if (!name || shops.some((shop) => shop.name.toLocaleLowerCase('fr-FR') === name.toLocaleLowerCase('fr-FR'))) return; setShops((current) => [...current, { name, address: newShop.address.trim() }]); setNewShop({ name: '', address: '' }) }}><label>Nom du magasin<input required value={newShop.name} onChange={(event) => setNewShop({ ...newShop, name: event.target.value })} /></label><label>Adresse (facultative)<input value={newShop.address} onChange={(event) => setNewShop({ ...newShop, address: event.target.value })} /></label><button className="primary-button" disabled={!newShop.name.trim() || shops.some((shop) => shop.name.toLocaleLowerCase('fr-FR') === newShop.name.trim().toLocaleLowerCase('fr-FR'))}>Ajouter</button></form>
          <div className="settings-list">{shops.map((shop) => <div className="settings-row" key={shop.name}><b>{shop.name}</b><label>Adresse<input value={shop.address} onChange={(event) => setShops((current) => current.map((entry) => entry.name === shop.name ? { ...entry, address: event.target.value } : entry))} /></label><button type="button" className="delete-button" title="Supprimer ce magasin" aria-label={`Supprimer ${shop.name}`} disabled={shops.length <= 1} onClick={() => { if (window.confirm(`Supprimer ${shop.name} ? Les prochains achats utiliseront un autre magasin.`)) setShops((current) => current.filter((entry) => entry.name !== shop.name)) }}>×</button></div>)}</div>
        </section>}

        {page === 'household' && <section className="workspace">
          <div className="page-heading"><div><p className="eyebrow">PRÉFÉRENCES</p><h1>Achats <span>réguliers.</span></h1></div>{plan.length > 0 && <button className="secondary-button" onClick={() => setPage('review')}>Retour aux courses</button>}</div>
          <form className="settings-add" onSubmit={(event) => { event.preventDefault(); const name = newHouseholdName.trim(); if (!name || householdItems.some((item) => item.name.toLocaleLowerCase('fr-FR') === name.toLocaleLowerCase('fr-FR'))) return; setHouseholdItems((current) => [...current, { id: crypto.randomUUID(), name, amount: 1, unit: 'pièce', frequency: 1, frequencyUnit: 'months', lastBought: '', store: availableStoreNames[0] }]); setNewHouseholdName('') }}><label>Nouvel article<input required value={newHouseholdName} onChange={(event) => setNewHouseholdName(event.target.value)} /></label><button className="primary-button" disabled={!newHouseholdName.trim() || householdItems.some((item) => item.name.toLocaleLowerCase('fr-FR') === newHouseholdName.trim().toLocaleLowerCase('fr-FR'))}>Ajouter</button></form>
          <div className="settings-list">{householdItems.map((item) => <div className="household-settings-row" key={item.id}>
            <label>Article<input aria-label={`Nom de ${item.name}`} defaultValue={item.name} onBlur={(event) => { const name = event.target.value.trim(); if (!name || householdItems.some((other) => other.id !== item.id && other.name.toLocaleLowerCase('fr-FR') === name.toLocaleLowerCase('fr-FR'))) { event.target.value = item.name; return } setHouseholdItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, name } : entry)) }} /></label>
            <label>Quantité<input type="number" min="0.01" step="any" defaultValue={item.amount} onBlur={(event) => { const value = event.target.valueAsNumber; if (Number.isFinite(value) && value > 0) setHouseholdItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, amount: value } : entry)); else event.target.value = String(item.amount) }} /></label>
            <label>Unité<input defaultValue={item.unit} onBlur={(event) => { const value = event.target.value.trim(); if (value) setHouseholdItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, unit: value } : entry)); else event.target.value = item.unit }} /></label>
            <label>Tous les<input type="number" min="1" step="1" defaultValue={item.frequency} onBlur={(event) => { const value = event.target.valueAsNumber; if (Number.isInteger(value) && value > 0) setHouseholdItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, frequency: value } : entry)); else event.target.value = String(item.frequency) }} /></label>
            <label>Fréquence<select value={item.frequencyUnit} onChange={(event) => setHouseholdItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, frequencyUnit: event.target.value as HouseholdItem['frequencyUnit'] } : entry))}><option value="days">jours</option><option value="weeks">semaines</option><option value="months">mois</option></select></label>
            <label>Dernier achat<input type="date" value={item.lastBought} onChange={(event) => setHouseholdItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, lastBought: event.target.value } : entry))} /></label>
            <fieldset className="household-stores"><legend>Magasins disponibles</legend>{availableStoreNames.map((name) => { const allowed = householdStores(item, availableStoreNames); return <label key={name}><input type="checkbox" checked={allowed.includes(name)} disabled={allowed.length === 1 && allowed.includes(name)} onChange={(event) => setHouseholdItems((current) => current.map((entry) => { if (entry.id !== item.id) return entry; const selected = householdStores(entry, availableStoreNames); const stores = event.target.checked ? [...selected, name] : selected.filter((store) => store !== name); return { ...entry, stores, store: stores.includes(entry.store) ? entry.store : stores[0] } }))} />{name}</label> })}</fieldset>
            <label>Magasin préféré<select value={householdStore(item, availableStoreNames)} onChange={(event) => setHouseholdItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, store: event.target.value } : entry))}>{householdStores(item, availableStoreNames).map((name) => <option key={name}>{name}</option>)}</select></label>
            <button type="button" className="delete-button" title="Supprimer cet article" aria-label={`Supprimer ${item.name}`} onClick={() => { if (window.confirm(`Supprimer ${item.name} ?`)) setHouseholdItems((current) => current.filter((entry) => entry.id !== item.id)) }}>×</button>
          </div>)}</div>
        </section>}

        {page === 'ingredients' && (
          <section className="workspace">
            <div className="page-heading">
              <div>
                <p className="eyebrow">BASE DES INGRÉDIENTS</p>
                <h1>Tous vos <span>ingrédients.</span></h1>
                <p className="heading-sub">Unité de base et magasins par défaut de chaque ingrédient.</p>
              </div>
              <div className="recipe-book-actions"><span className="recipe-total">{ingredientCatalog.length} INGRÉDIENTS</span></div>
            </div>
            <div className="catalog-help"><b>Comment ça marche ?</b><ul><li>Chaque ingrédient des recettes est listé ici avec son unité de base et ses magasins par défaut (Colruyt, Delhaize et Carrefour au départ).</li><li>Si une recette ne précise aucun magasin pour un ingrédient, ces magasins par défaut sont utilisés.</li><li>Si vous cochez ou décochez des magasins dans la recette elle-même, ce choix est prioritaire et c’est lui qui apparaît dans la liste de courses.</li></ul></div>
            <label className="recipe-search"><span aria-hidden="true">⌕</span><input aria-label="Rechercher un ingrédient" placeholder="Rechercher un ingrédient…" value={ingredientSearch} onChange={(event) => setIngredientSearch(event.target.value)} /></label>
            <div className="ingredients-table-wrap"><table className="ingredients-table catalog-table"><thead><tr><th>INGRÉDIENT</th><th className="amount-col">RECETTES</th><th className="unit-col">UNITÉ DE BASE</th><th>MAGASINS PAR DÉFAUT</th></tr></thead><tbody>
              {visibleCatalog.map((entry) => <tr key={entry.name}><td className="ingredient-name">{entry.name}</td><td className="quantity">{ingredientUsage.get(entry.name.toLowerCase()) ?? 0}</td><td><input className="catalog-unit" aria-label={`Unité de base de ${entry.name}`} value={entry.baseUnit} onChange={(event) => updateCatalogEntry(entry.name, { baseUnit: event.target.value })} /></td><td><div className="store-checks">{availableStoreNames.map((store) => <label key={store}><input type="checkbox" checked={entry.stores.includes(store)} onChange={(event) => toggleCatalogStore(entry, store, event.target.checked)} />{store}</label>)}</div></td></tr>)}
            </tbody></table></div>
            {!visibleCatalog.length && <p className="no-recipes-found">Aucun ingrédient ne correspond à cette recherche.</p>}
          </section>
        )}

        {page === 'recipes' && (
          <section className="workspace">
            <div className="page-heading">
              <div>
                <p className="eyebrow">QUELQUES IDÉES POUR COMMENCER</p>
                <h1>Le carnet de <span>recettes.</span></h1>
                <p className="heading-sub">Ajoutez vos recettes, adaptez-les et gardez vos favoris au même endroit.</p>
              </div>
              <div className="recipe-book-actions"><span className="recipe-total">{recipes.length} RECETTES</span><button className="primary-button" onClick={() => openRecipeEditor()}>+ Nouvelle recette</button></div>
            </div>
            <div className="library-filters">
              <label className="recipe-search"><span aria-hidden="true">⌕</span><input aria-label="Rechercher dans le carnet" placeholder="Rechercher une recette…" value={librarySearch} onChange={(event) => setLibrarySearch(event.target.value)} /></label>
              <select aria-label="Filtrer par livre" value={libraryBook} onChange={(event) => setLibraryBook(event.target.value)}><option value="">Tous les livres</option>{libraryBooks.map((book) => <option key={book}>{book}</option>)}</select>
              <select aria-label="Filtrer par fiabilité" value={libraryCheck} onChange={(event) => setLibraryCheck(event.target.value)}><option value="">Toutes les fiabilités</option><option value="check">À vérifier (moins de 90 %)</option><option value="ok">Fiables (90 % et plus)</option></select>
              <span className="recipe-total">{libraryRecipes.length} AFFICHÉES</span>
            </div>
            <div className="recipe-library">
              {libraryRecipes.map((recipe, index) => {
                const metadata = recipeMetadata[recipe.id] ?? { rating: 0, lastCookedAt: null }
                return (
                  <article className="library-recipe" key={recipe.id}>
                    <div className="library-recipe-top">
                      <button className="library-recipe-heading" aria-expanded={openRecipeId === recipe.id} onClick={() => setOpenRecipeId(openRecipeId === recipe.id ? null : recipe.id)}>
                        <span className="library-number">{String(index + 1).padStart(2, '0')}</span>
                        <span className="library-name"><small>{recipe.category} · {recipe.types.join(' / ')}</small><b>{recipe.name}</b>{recipe.source && <span className="library-source">{sourceLabel(recipe.source)}{(() => { const info = confidenceInfo(recipe.source.confidence); return info ? <em className={`confidence-chip ${info.className}`}>{info.text}</em> : null })()}</span>}</span>
                        <span className="library-time">◷ &nbsp;{recipe.time} min</span>
                        <span className="chevron">{openRecipeId === recipe.id ? '⌃' : '⌄'}</span>
                      </button>
                      <div className="recipe-header-meta">
                        <div className="rating-control" aria-label={`Noter ${recipe.name}`}>
                          <span>VOTRE NOTE</span>
                          {[1, 2, 3, 4, 5].map((rating) => <button key={rating} className={rating <= metadata.rating ? 'star-filled' : ''} aria-label={`${rating} ${rating === 1 ? 'étoile' : 'étoiles'} sur 5`} aria-pressed={metadata.rating === rating} onClick={() => setRecipeRating(recipe.id, metadata.rating === rating ? 0 : rating)}>★</button>)}
                        </div>
                        <div className="recipe-header-actions"><span className="last-cooked">Dernière préparation : {metadata.lastCookedAt ? formatFrenchDate(metadata.lastCookedAt, { day: 'numeric', month: 'short', year: 'numeric' }) : 'Jamais'}</span><button className="mini-action" onClick={(event) => { event.stopPropagation(); openRecipeEditor(recipe) }}>Modifier</button><button className="mini-action danger" onClick={(event) => { event.stopPropagation(); deleteRecipe(recipe.id) }}>Supprimer</button></div>
                      </div>
                    </div>
                    {openRecipeId === recipe.id && (
                      <div className="recipe-details">
                        {recipeImageUrl(recipe) && <figure className="recipe-photo"><img src={recipeImageUrl(recipe)} alt={`Page du livre pour ${recipe.name}`} loading="lazy" /><figcaption>Photo de la recette dans le livre</figcaption></figure>}
                        <div><h3>Ingrédients · {recipe.servings} portions</h3>{recipe.ingredients.map((ingredient) => <p key={ingredient.name}>{ingredient.name}{ingredient.note ? <small className="ingredient-note"> {ingredient.note}</small> : null} <span>{formatQuantity(ingredient.amount)} {displayFrenchUnit(ingredient.unit, ingredient.amount)}</span></p>)}</div>
                        <div><h3>Préparation</h3><ol>{recipe.instructions.map((instruction) => <li key={instruction}>{instruction}</li>)}</ol><button className="text-button" onClick={() => { addRecipe(recipe.id); setPage('plan') }}>+ Ajouter au menu de la semaine</button></div>
                        {recipe.source && <div className="recipe-source"><h3>Source</h3><p><b>{recipe.source.book}</b>{recipe.source.page ? ` · page ${recipe.source.page}` : ''}</p>{(() => { const info = confidenceInfo(recipe.source.confidence); return info ? <p><em className={`confidence-chip ${info.className}`}>{info.text}</em></p> : null })()}{recipe.source.image && <p className="source-meta">Photo : {recipe.source.image}</p>}{recipe.source.notes && <p className="source-meta">{recipe.source.notes}</p>}</div>}
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          </section>
        )}
      </main>
      {renameDraft && <div className="family-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setRenameDraft(null) }}><section className="family-modal" role="dialog" aria-modal="true" aria-labelledby="rename-title" onKeyDown={(event) => { if (event.key === 'Escape') setRenameDraft(null) }}><button className="family-modal-close" aria-label="Fermer" onClick={() => setRenameDraft(null)}>×</button><h2 id="rename-title">{renameDraft.kind === 'plan' ? 'Renommer le menu' : 'Renommer la liste'}</h2><form className="family-form" onSubmit={(event) => { event.preventDefault(); saveSavedItemName() }}><label>Nom<input autoFocus required value={renameDraft.name} onChange={(event) => setRenameDraft({ ...renameDraft, name: event.target.value })} /></label><div className="family-modal-actions"><button type="button" className="secondary-button" onClick={() => setRenameDraft(null)}>Annuler</button><button type="submit" className="primary-button" disabled={!renameDraft.name.trim()}>Enregistrer</button></div></form></section></div>}
      {familySettingsOpen && <div className="family-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setFamilySettingsOpen(false) }}><section className="family-modal" role="dialog" aria-modal="true" aria-labelledby="family-modal-title"><button className="family-modal-close" aria-label="Fermer" onClick={() => setFamilySettingsOpen(false)}>×</button><p className="eyebrow">PARTAGE FAMILIAL</p><h2 id="family-modal-title">Synchroniser vos appareils</h2><p className="family-modal-copy">Configurez la connexion une fois sur chaque téléphone. Le même code familial donne accès aux mêmes menus et listes, sans compte utilisateur.</p>
        {syncError && <p className="family-error" role="alert">{syncError}</p>}
        <form className="family-form" onSubmit={saveFamilyConnection}><p className="family-project-label">Projet partagé : <b>recettes-famille</b></p><label>Code familial partagé<input type="password" required minLength={16} autoComplete="new-password" placeholder="Au moins 16 caractères" value={familyForm.accessCode} onChange={(event) => setFamilyForm({ ...familyForm, accessCode: event.target.value })} /></label><p className="family-code-note">Le code doit aussi être défini comme secret <code>FAMILY_ACCESS_CODE</code> dans Supabase. Il est mémorisé uniquement dans ce navigateur. Choisissez un code long et difficile à deviner.</p><div className="family-modal-actions"><button type="button" className="secondary-button" onClick={() => setFamilySettingsOpen(false)}>Fermer</button><button type="submit" className="primary-button">Connecter cet appareil <span>→</span></button></div></form>
        <p className="family-sync-footnote">{syncStatus === 'connected' ? 'Les changements se synchronisent entre appareils environ toutes les 15 secondes.' : 'En mode local, vos données restent enregistrées uniquement dans ce navigateur.'}</p>
      </section></div>}
      {recipeEditorOpen && <div className="family-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setRecipeEditorOpen(false) }}><section className="family-modal recipe-editor-modal" role="dialog" aria-modal="true" aria-labelledby="recipe-editor-title"><button className="family-modal-close" aria-label="Fermer" onClick={() => setRecipeEditorOpen(false)}>×</button><p className="eyebrow">CARNET DE RECETTES</p><h2 id="recipe-editor-title">{editingRecipeId ? 'Modifier la recette' : 'Ajouter une recette'}</h2><form className="recipe-form" onSubmit={saveRecipe}><div className="recipe-form-grid"><label>Nom de la recette<input required value={recipeDraft.name} onChange={(event) => setRecipeDraft({ ...recipeDraft, name: event.target.value })} /></label><label>Catégorie<input placeholder="Ex. RAPIDE, FAMILLE…" value={recipeDraft.category} onChange={(event) => setRecipeDraft({ ...recipeDraft, category: event.target.value })} /></label><label>Temps de cuisson (minutes)<input required type="number" min="1" value={recipeDraft.time} onChange={(event) => setRecipeDraft({ ...recipeDraft, time: Number(event.target.value) })} /></label><label>Portions de base<input required type="number" min="1" value={recipeDraft.servings} onChange={(event) => setRecipeDraft({ ...recipeDraft, servings: Number(event.target.value) })} /></label><label className="recipe-form-wide">Types / cuisines<input placeholder="Ex. Végétarien, Italien, Rapide" value={recipeDraft.types.join(', ')} onChange={(event) => setRecipeDraft({ ...recipeDraft, types: event.target.value.split(',').map((item) => item.trim()).filter(Boolean) })} /></label><label>Livre ou source<input placeholder="Ex. Zéro sucre & IG bas" value={recipeDraft.source?.book ?? ''} onChange={(event) => setRecipeDraft({ ...recipeDraft, source: { ...recipeDraft.source, book: event.target.value, page: recipeDraft.source?.page ?? null } })} /></label><label>Page<input type="number" min="1" value={recipeDraft.source?.page ?? ''} onChange={(event) => setRecipeDraft({ ...recipeDraft, source: { ...recipeDraft.source, book: recipeDraft.source?.book ?? '', page: event.target.value ? Number(event.target.value) : null } })} /></label><label>Fiabilité de la lecture (%)<input type="number" min="0" max="100" placeholder="Ex. 95" value={recipeDraft.source?.confidence === undefined ? '' : Math.round(recipeDraft.source.confidence * 100)} onChange={(event) => setRecipeDraft({ ...recipeDraft, source: { book: recipeDraft.source?.book ?? '', page: recipeDraft.source?.page ?? null, ...recipeDraft.source, confidence: event.target.value === '' ? undefined : Math.min(100, Math.max(0, Number(event.target.value))) / 100 } })} /></label></div><div className="recipe-form-section"><div className="recipe-form-section-head"><h3>Ingrédients</h3><button type="button" className="text-button" onClick={() => setRecipeDraft({ ...recipeDraft, ingredients: [...recipeDraft.ingredients, { name: '', amount: 1, unit: 'g', stores: [] }] })}>+ Ajouter un ingrédient</button></div>{recipeDraft.ingredients.map((ingredient, index) => <div className="draft-ingredient" key={`${index}-${ingredient.name}`}><div className="draft-ingredient-main"><input aria-label={`Nom de l’ingrédient ${index + 1}`} placeholder="Ingrédient" value={ingredient.name} onChange={(event) => setRecipeDraft({ ...recipeDraft, ingredients: recipeDraft.ingredients.map((item, itemIndex) => itemIndex === index ? { ...item, name: event.target.value } : item) })} /><input aria-label={`Quantité de l’ingrédient ${index + 1}`} type="number" min="0" step="any" placeholder="Quantité" value={ingredient.amount} onChange={(event) => setRecipeDraft({ ...recipeDraft, ingredients: recipeDraft.ingredients.map((item, itemIndex) => itemIndex === index ? { ...item, amount: Number(event.target.value) } : item) })} /><input aria-label={`Unité de l’ingrédient ${index + 1}`} placeholder="g, ml, pièce…" value={ingredient.unit} onChange={(event) => setRecipeDraft({ ...recipeDraft, ingredients: recipeDraft.ingredients.map((item, itemIndex) => itemIndex === index ? { ...item, unit: event.target.value } : item) })} /><button type="button" className="delete-button" aria-label={`Supprimer l’ingrédient ${index + 1}`} onClick={() => setRecipeDraft({ ...recipeDraft, ingredients: recipeDraft.ingredients.filter((_, itemIndex) => itemIndex !== index) })}>×</button></div><div className="store-checks"><span>Magasins autorisés :</span>{availableStoreNames.map((store) => <label key={store}><input type="checkbox" checked={effectiveStores(ingredient, ingredientCatalog).some((choice) => choice.name === store)} onChange={(event) => setRecipeDraft({ ...recipeDraft, ingredients: recipeDraft.ingredients.map((item, itemIndex) => { if (itemIndex !== index) return item; const base = effectiveStores(item, ingredientCatalog); const stores = event.target.checked ? [...base, { name: store, preference: base.length + 1 }] : base.filter((choice) => choice.name !== store); return { ...item, stores: stores.map((choice, order) => ({ ...choice, preference: order + 1 })) } }) })} />{store}</label>)}<button type="button" className="mini-action" onClick={() => setRecipeDraft({ ...recipeDraft, ingredients: recipeDraft.ingredients.map((item, itemIndex) => itemIndex === index ? { ...item, stores: availableStoreNames.map((name, storeIndex) => ({ name, preference: storeIndex + 1 })) } : item) })}>Tous</button>{ingredient.stores.length ? <button type="button" className="mini-action" onClick={() => setRecipeDraft({ ...recipeDraft, ingredients: recipeDraft.ingredients.map((item, itemIndex) => itemIndex === index ? { ...item, stores: [] } : item) })}>Par défaut</button> : <em className="store-default-hint">magasins par défaut (page Ingrédients)</em>}</div></div>)}</div><div className="recipe-form-section"><div className="recipe-form-section-head"><h3>Instructions</h3><button type="button" className="text-button" onClick={() => setRecipeDraft({ ...recipeDraft, instructions: [...recipeDraft.instructions, ''] })}>+ Ajouter une étape</button></div>{recipeDraft.instructions.map((instruction, index) => <div className="draft-instruction" key={index}><span>{index + 1}</span><textarea aria-label={`Étape ${index + 1}`} rows={2} placeholder="Décrivez cette étape…" value={instruction} onChange={(event) => setRecipeDraft({ ...recipeDraft, instructions: recipeDraft.instructions.map((item, itemIndex) => itemIndex === index ? event.target.value : item) })} /><button type="button" className="delete-button" aria-label={`Supprimer l’étape ${index + 1}`} onClick={() => setRecipeDraft({ ...recipeDraft, instructions: recipeDraft.instructions.filter((_, itemIndex) => itemIndex !== index) })}>×</button></div>)}</div><div className="family-modal-actions"><button type="button" className="secondary-button" onClick={() => setRecipeEditorOpen(false)}>Annuler</button><button type="submit" className="primary-button">Enregistrer la recette <span>→</span></button></div></form></section></div>}
    </div>
  )
}

export default App
