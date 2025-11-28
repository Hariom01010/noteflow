import type { Notes } from "@/types";

const DB_NAME = "noteflow";
const DB_VERSION = 1;

const DB_STORE = "notes";
export function createDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    console.log();

    request.onsuccess = (event) => {
      const db = event.target?.result;
      console.log("Connected to DB successfully");
      resolve(db);
    };

    request.onerror = (event) => {
      console.log("Error connecting to DB: ", event.target?.error?.message);
      reject(event.target?.error?.message);
    };

    request.onupgradeneeded = (event) => {
      const noteStore = event.currentTarget?.result.createObjectStore(
        DB_STORE,
        { keyPath: "id" }
      );
      noteStore.createIndex("by-title", "title");
    };
  });
}

export function putNote(db: IDBDatabase, note: Notes): Promise<void> {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(DB_STORE, "readwrite");
    const objStore = transaction.objectStore(DB_STORE);
    const request = objStore.put(note);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

export function getAllNotes(db: IDBDatabase): Promise<Notes[]> {
  return new Promise((resolve, reject)=>{
    const transaction = db.transaction(DB_STORE, "readonly");
    const store = transaction.objectStore(DB_STORE);
    const request = store.getAll();

    request.onsuccess = ()=>resolve(request.result);
    request.onerror = ()=>reject(request.error);
  })
}

export function getNoteById(db: IDBDatabase, id: string): Promise<Notes>{
  return new Promise((resolve, reject)=>{
    const transaction = db.transaction(DB_STORE, "readonly");
    const store = transaction.objectStore(DB_STORE);
    const request = store.get(id);

    request.onsuccess = ()=> resolve(request.result)
    request.onerror = ()=> reject(request.error)
  })
}

export function deleteNoteById(db: IDBDatabase, id: string): Promise<void>{
  return new Promise((resolve, reject)=>{
    const transaction = db.transaction(DB_STORE, "readwrite");
    const store = transaction.objectStore(DB_STORE);
    const request = store.delete(id);

    request.onsuccess = ()=> resolve(request.result)
    request.onerror = ()=> reject(request.error)
  })
}