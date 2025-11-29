import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { v4 as uuidv4 } from "uuid";
import { get, set } from "idb-keyval";
import { Editor } from "@/components/Editor";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/app-sidebar";
import { createDatabase } from "@/lib/db";

export default function EditorLayout() {
  const [db, setDb] = useState<IDBDatabase | null>(null);
  const [zenMode, setZenMode] = useState(false);
  useEffect(() => {
    const connectDB = async () => {
      const db = await createDatabase();
      setDb(db);
    };
    connectDB();
  }, []);

  const toggleZenMode = useCallback(async () => {
    const enterZenMode = !zenMode;

    if (enterZenMode) {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      } else if ((document.documentElement as any).webkitRequestFullscreen) {
        (document.documentElement as any).webkitRequestFullscreen();
      }
      setZenMode(true);
    } else {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if ((document as any).webkitExitFullscreen) {
        (document as any).webkitExitFullscreen();
      }
      setZenMode(false);
    }
  }, [zenMode]);

  if (!db) {
    return <p>Loading...</p>;
  }
  return (
    <SidebarProvider>
      <AppSidebar db={db} zenMode={zenMode} />
      <main className="">
        {zenMode ? <></> : <SidebarTrigger />}
        <Editor db={db} zenMode={zenMode} setZenMode={toggleZenMode} />
      </main>
    </SidebarProvider>
  );
}
