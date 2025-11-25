import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { v4 as uuidv4 } from "uuid";
import { get, set } from "idb-keyval";
import { Editor } from "@/components/Editor";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/app-sidebar";
import { createDatabase } from "@/lib/db";

export default function EditorLayout() {
  useEffect(() => {
    const connectDB = async ()=>{
      const db = await createDatabase();
      console.log(db)
      return db;
    }
    connectDB();
  }, []);

  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="">
        <SidebarTrigger />
        <Editor />
      </main>
    </SidebarProvider>
  );
}
