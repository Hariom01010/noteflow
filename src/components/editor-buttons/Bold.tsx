import React from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { Button } from "../ui/button";
import { BoldIcon } from "lucide-react";
import { Kbd } from "../ui/kbd";
import { useEditorState, type Editor } from "@tiptap/react";

function BoldButton({editor}: {editor:Editor | null}) {
    const editorState = useEditorState({editor, selector: (ctx)=>{return {isBold: ctx.editor?.isActive('bold')?? false} }})
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          accessKey="b"
          onClick={() => {
            editor?.chain().focus().toggleBold().run();
          }}
          className={`text-white hover:bg-purple-800 cursor-pointer ${editorState?.isBold? "bg-purple-500": "bg-transparent"}`}
        >
          <BoldIcon />
        </Button>
      </TooltipTrigger>
      <TooltipContent className=" text-gray-400">
        <p>Bold</p>
        <Kbd className="bg-white">Ctrl + Shift + b</Kbd>
      </TooltipContent>
    </Tooltip>
  );
}

export default BoldButton;
