import React, { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
} from "./ui/sidebar";
import { Plus } from "lucide-react";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { Link } from "react-router";
import { v4 as uuidv4 } from "uuid";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Input } from "./ui/input";

export default function AppSidebar() {
  const [title, setTitle] = useState("Default Title");
  const createNote = (title: string) => {
    const noteId = uuidv4();
    console.log({
      noteId,
      title,
    });
  };

  return (
    <Sidebar>
      <SidebarHeader className="p-3">
        <Link to="/">
          <p className="font-semibold text-xl">NoteFlow</p>
        </Link>
      </SidebarHeader>
      <Separator />
      <SidebarContent>
        <SidebarGroup>
          <Dialog>
            <DialogTrigger>
              <Button className="cursor-pointer my-3 w-full">
                <Plus /> New Note
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>What's the title</DialogTitle>
                <DialogDescription>Make it something unique</DialogDescription>
              </DialogHeader>
              <Input
                type="text"
                placeholder="Note 1"
                onChange={(event) => setTitle(event.target.value)}
              />
              <DialogFooter>
                <DialogClose asChild>
                  <Button onClick={() => createNote(title)}>Submit</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <SidebarGroupLabel>My Pages</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu></SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
