import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { v4 as uuidv4 } from "uuid";
import { get, set } from "idb-keyval";
import { Editor } from "@/components/Editor";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/app-sidebar";
import { createDatabase } from "@/lib/db";

export default function EditorLayout() {
  const [db, setDb] = useState<IDBDatabase | null>(null);

  useEffect(() => {
    const connectDB = async ()=>{
      const db = await createDatabase();
      setDb(db)
    }
    connectDB();
  }, []);
  if (!db){
    return(
      <p>Loading...</p>
    )
  }
  return (
    <SidebarProvider>
      <AppSidebar db={db} />
      <main className="">
        <SidebarTrigger />
        <Editor db={db}/>
      </main>
    </SidebarProvider>
  );
}
