import Document from "@tiptap/extension-document";
import Text from "@tiptap/extension-text";
import Paragraph from "@tiptap/extension-paragraph";
import Bold from "@tiptap/extension-bold";
import Italic from "@tiptap/extension-italic";
import Heading from "@tiptap/extension-heading";
import { Placeholder } from "@tiptap/extensions";
import { useEditor, EditorContent } from "@tiptap/react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Maximize2 } from "lucide-react";
import MenuEditor from "./MenuEditor";

export const Editor = () => {
  const editor = useEditor({
    extensions: [
      Document,
      Paragraph,
      Bold,
      Text,
      Italic,
      Heading,
      Placeholder.configure({ placeholder: "Write Something..." }),
    ],
  });
  return (
    <div className="ml-10 my-6 w-[80vw] max-w-[80vw]">
      <div className="flex justify-between items-center">
        <h1>My Title</h1>
        <div>
          <Button className="bg-transparent text-white my-3 hover:bg-transparent cursor-pointer">
            <Maximize2 /> Zen Mode
          </Button>
          <Button>Save</Button>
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
