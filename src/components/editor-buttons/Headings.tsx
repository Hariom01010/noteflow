import React from "react";
import { useEditorState, type Editor } from "@tiptap/react";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { Button } from "../ui/button";
import { Heading1 } from "lucide-react";
import { Kbd } from "../ui/kbd";

function HeadingButtons({ editor }: { editor: Editor | null }) {
  const editorState = useEditorState({
    editor,
    selector: (ctx) => {
      return {
        isHeading1: ctx.editor?.isActive("heading", { level: 1 }) ?? false,
        isHeading2: ctx.editor?.isActive("heading", { level: 2 }) ?? false,
        isHeading3: ctx.editor?.isActive("heading", { level: 3 }) ?? false,
        isHeading4: ctx.editor?.isActive("heading", { level: 4 }) ?? false,
        isHeading5: ctx.editor?.isActive("heading", { level: 5 }) ?? false,
        isHeading6: ctx.editor?.isActive("heading", { level: 6 }) ?? false,
      };
    },
  });
  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            accessKey="1"
            onClick={() => {
              editor?.chain().focus().toggleHeading({level: 1}).run();
            }}
            className={`text-white hover:bg-purple-800 cursor-pointer ${
              editorState?.isHeading1 ? "bg-purple-500" : "bg-transparent"
            }`}
          >
            <Heading1 />
          </Button>
        </TooltipTrigger>
        <TooltipContent className=" text-gray-400">
          <p>Heading 1</p>
          <Kbd className="bg-white">Ctrl + Shift + 1</Kbd>
        </TooltipContent>
      </Tooltip>
    </>
  );
}

export default HeadingButtons;
