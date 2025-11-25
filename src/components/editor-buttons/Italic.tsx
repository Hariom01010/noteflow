import React from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { Button } from "../ui/button";
import { ItalicIcon } from "lucide-react";
import { Kbd } from "../ui/kbd";
import { useEditorState, type Editor } from "@tiptap/react";

function ItalicButton({editor}: {editor:Editor | null}) {
    const editorState = useEditorState({editor, selector: (ctx)=>{return {isItalic: ctx.editor?.isActive('italic')?? false} }})
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          accessKey="i"
          onClick={() => {
            editor?.chain().focus().toggleItalic().run();
          }}
          className={`text-white hover:bg-purple-800 cursor-pointer ${editorState?.isItalic? "bg-purple-500": "bg-transparent"}`}
        >
          <ItalicIcon />
        </Button>
      </TooltipTrigger>
      <TooltipContent className=" text-gray-400">
        <p>Italic</p>
        <Kbd className="bg-white">Ctrl + Shift + i</Kbd>
      </TooltipContent>
    </Tooltip>
  );
}

export default ItalicButton;
