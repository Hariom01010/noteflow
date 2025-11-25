import BoldButton from "./editor-buttons/Bold";
import HeadingButtons from "./editor-buttons/Headings";
import ItalicButton from "./editor-buttons/Italic";
import type { Editor } from "@tiptap/react";

function MenuEditor({editor}: {editor:Editor | null}) {
  return (
    <div className="my-2">
      <BoldButton editor={editor}/>
      <ItalicButton editor={editor}/>
      <HeadingButtons editor={editor}/>
    </div>
  );
}

export default MenuEditor;
