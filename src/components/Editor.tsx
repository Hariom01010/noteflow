import Document from "@tiptap/extension-document";
import Text from "@tiptap/extension-text";
import Paragraph from "@tiptap/extension-paragraph";
import Bold from "@tiptap/extension-bold";
import Italic from "@tiptap/extension-italic";
import Heading from "@tiptap/extension-heading";
import { BulletList, OrderedList, ListItem } from "@tiptap/extension-list";
import { Placeholder } from "@tiptap/extensions";
import CodeBlock from "@tiptap/extension-code-block";
import { useEditor, EditorContent } from "@tiptap/react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Check, Maximize2, Minimize2, Pencil } from "lucide-react";
import MenuEditor from "./MenuEditor";
import { useParams } from "react-router";
import { useEffect, useState } from "react";
import type { Notes } from "@/types";
import { getNoteById, putNote } from "@/lib/db";

type EditorProps = {
  db: IDBDatabase | null;
  zenMode: boolean;
};

export const Editor = ({ db, zenMode, setZenMode }: EditorProps) => {
  const { noteId } = useParams();
  const [note, setNote] = useState<Notes>();
  const [title, setTitle] = useState("");
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [dirty, setIsDirty] = useState(false);

  const editor = useEditor({
    extensions: [
      Document,
      Paragraph,
      Bold,
      Text,
      Italic,
      Heading,
      ListItem,
      Placeholder.configure({ placeholder: "Write Something..." }),
      BulletList.configure({
        itemTypeName: "listItem",
        HTMLAttributes: { class: `list-disc m-4` },
      }),
      OrderedList.configure({
        itemTypeName: "listItem",
        HTMLAttributes: { class: `list-decimal m-4` },
      }),
      CodeBlock.configure({
        enableTabIndentation: true,
        HTMLAttributes: { class: `bg-sidebar w-fit p-3 rounded-md` },
        defaultLanguage: "javascript",
      }),
    ],
  });

  useEffect(() => {
    const getNote = async () => {
      const note = await getNoteById(db, noteId);
      editor.commands.setContent(note.doc);
      setNote(note);
    };
    getNote();
  }, [db, noteId]);

  const saveContent = () => {
    const contentJson = editor.getJSON();
    const contentText = editor.getText();
    const contentHtml = editor.getHTML();
    putNote(db, {
      ...note,
      doc: contentJson,
      text: contentText,
      html: contentHtml,
      updatedAt: Date.now().toString(),
      isDirty: false,
    });
    setIsDirty(false);
  };

  const editTitle = () => {
    setIsEditingTitle(!isEditingTitle);
  };

  return (
    <div className="ml-10 my-6 w-[80vw] max-w-[80vw]">
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <h1
            className="mr-2 outline-none"
            contentEditable={isEditingTitle}
            onChange={(e) => console.log(e.target.value)}
          >
            {note ? note.title : "Default Title"}
          </h1>
          <Button
            className="bg-transparent text-white cursor-pointer"
            onClick={editTitle}
          >
            {isEditingTitle ? <Check /> : <Pencil size={50} />}
          </Button>
        </div>
        <div>
          <Button
            className="bg-transparent text-white my-3 hover:bg-transparent cursor-pointer"
            onClick={setZenMode}
          >
            {zenMode?<Minimize2 />:<Maximize2 />} Zen Mode
          </Button>
          <Button onClick={saveContent} disabled={dirty ? false : true}>
            Save
          </Button>
        </div>
      </div>
      <Separator />
      <MenuEditor editor={editor} />
      <Separator />
      <EditorContent
        editor={editor}
        className="text-white mt-5 outline-none border-none"
      />
    </div>
  );
};
