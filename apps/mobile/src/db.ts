import * as SQLite from 'expo-sqlite';
let database: Promise<SQLite.SQLiteDatabase> | null = null;
export function getDb() {
  if (!database) database = SQLite.openDatabaseAsync('brobean-mobile.db');
  return database;
}
export async function initDb() {
  const db = await getDb();
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS cache (key TEXT PRIMARY KEY NOT NULL, payload TEXT NOT NULL, updated_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS recipes (
      id TEXT PRIMARY KEY NOT NULL, name TEXT NOT NULL, method TEXT NOT NULL,
      coffee TEXT NOT NULL, water TEXT NOT NULL, ratio TEXT NOT NULL,
      grind TEXT NOT NULL, temperature TEXT NOT NULL, duration TEXT NOT NULL,
      steps TEXT NOT NULL, notes TEXT NOT NULL, createdAt TEXT NOT NULL
    );
  `);
}
export async function saveCache<T>(key: string, value: T) {
  const db = await getDb();
  await db.runAsync('INSERT OR REPLACE INTO cache (key,payload,updated_at) VALUES (?,?,?)',
    key, JSON.stringify(value), new Date().toISOString());
}
export async function readCache<T>(key: string): Promise<T | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<{payload:string}>('SELECT payload FROM cache WHERE key=?', key);
  return row ? JSON.parse(row.payload) as T : null;
}
export async function listRecipes(): Promise<import('./types').Recipe[]> {
  const db = await getDb();
  return db.getAllAsync<import('./types').Recipe>('SELECT * FROM recipes ORDER BY createdAt DESC');
}
export async function saveRecipe(recipe: import('./types').Recipe) {
  const db = await getDb();
  await db.runAsync(`INSERT OR REPLACE INTO recipes
    (id,name,method,coffee,water,ratio,grind,temperature,duration,steps,notes,createdAt)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
    recipe.id, recipe.name, recipe.method, recipe.coffee, recipe.water, recipe.ratio,
    recipe.grind, recipe.temperature, recipe.duration, recipe.steps, recipe.notes, recipe.createdAt);
}
export async function deleteRecipe(id: string) {
  const db = await getDb();
  await db.runAsync('DELETE FROM recipes WHERE id=?', id);
}
