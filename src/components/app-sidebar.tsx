import React, { useEffect, useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar";
import { EllipsisVertical, Plus } from "lucide-react";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { Link, useNavigate } from "react-router";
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
import type { Notes } from "@/types";
import { deleteNoteById, getAllNotes, putNote } from "@/lib/db";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

type AppSidebarProps = {
  db: IDBDatabase | null;
  zenMode: boolean;
};

export default function AppSidebar({ db, zenMode }: AppSidebarProps) {
  if(zenMode){
    return null
  }
  const [title, setTitle] = useState("Default Title");
  const [notes, setNotes] = useState<Notes[] | []>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const getNotes = async () => {
      const allNotes = await getAllNotes(db);
      setNotes(allNotes);
    };
    getNotes();
  }, [db]);

  const createNote = async (title: string) => {
    const noteId = uuidv4();
    const currentDate = Date.now().toString();
    const finalNote: Notes = {
      id: noteId,
      archived: false,
      createdAt: currentDate,
      isDirty: false,
      pinned: false,
      title,
      updatedAt: currentDate,
      html: "",
      doc: "",
      text: "",
    };
    putNote(db, finalNote);
    const allNotes = await getAllNotes(db);
    setNotes(allNotes);
  };

  const deleteNote = (noteid: string) => {
    deleteNoteById(db, noteid);
    navigate("/notes")
  };

  if (!notes) {
    return <p>loading...</p>;
  }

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
          {notes.map((note) => {
            return (
              <SidebarMenuItem key={note.id}>
                <Link to={`/notes/${note.id}`}>
                  <SidebarMenuButton className="justify-between">
                    {note.title}
                    <Dialog>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <EllipsisVertical />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DialogTrigger asChild>
                            <DropdownMenuItem>Delete</DropdownMenuItem>
                          </DialogTrigger>
                        </DropdownMenuContent>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>
                              Are you sure you want to delete the note?
                            </DialogTitle>
                            <DialogDescription>
                              Note: This action is irreversible
                            </DialogDescription>
                          </DialogHeader>
                          <DialogFooter>
                            <DialogClose asChild>
                              <Button>Cancel</Button>
                            </DialogClose>
                            <DialogClose asChild>
                              <Button
                                variant={"destructive"}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  deleteNote(note.id);
                                }}
                              >
                                Delete
                              </Button>
                            </DialogClose>
                          </DialogFooter>
                        </DialogContent>
                      </DropdownMenu>
                    </Dialog>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            );
          })}
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
