import BoldButton from "./editor-buttons/Bold";
import HeadingButtons from "./editor-buttons/Headings";
import ItalicButton from "./editor-buttons/Italic";
import type { Editor } from "@tiptap/react";
import BulletList from "./editor-buttons/BulletList";
import OrderedList from "./editor-buttons/OrderedList";
import CodeBlock from "./editor-buttons/CodeBlock";

function MenuEditor({editor}: {editor:Editor | null}) {
  return (
    <div className="my-2 flex space-x-4">
      <BoldButton editor={editor}/>
      <ItalicButton editor={editor}/>
      <HeadingButtons editor={editor}/>
      <BulletList editor={editor}/>
      <OrderedList editor={editor} />
      <CodeBlock editor={editor} />
    </div>
  );
}

export default MenuEditor;
