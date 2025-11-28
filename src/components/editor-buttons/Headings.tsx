import React from "react";
import { useEditorState, type Editor } from "@tiptap/react";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { Button } from "../ui/button";
import { Heading1, Heading2, Heading3, Heading4, Heading5, Heading6 } from "lucide-react";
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
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            accessKey="2"
            onClick={() => {
              editor?.chain().focus().toggleHeading({level: 2}).run();
            }}
            className={`text-white hover:bg-purple-800 cursor-pointer ${
              editorState?.isHeading2 ? "bg-purple-500" : "bg-transparent"
            }`}
          >
            <Heading2 />
          </Button>
        </TooltipTrigger>
        <TooltipContent className=" text-gray-400">
          <p>Heading 2</p>
          <Kbd className="bg-white">Ctrl + Shift + 2</Kbd>
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            accessKey="3"
            onClick={() => {
              editor?.chain().focus().toggleHeading({level: 3}).run();
            }}
            className={`text-white hover:bg-purple-800 cursor-pointer ${
              editorState?.isHeading3 ? "bg-purple-500" : "bg-transparent"
            }`}
          >
            <Heading3 />
          </Button>
        </TooltipTrigger>
        <TooltipContent className=" text-gray-400">
          <p>Heading 3</p>
          <Kbd className="bg-white">Ctrl + Shift + 3</Kbd>
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            accessKey="4"
            onClick={() => {
              editor?.chain().focus().toggleHeading({level: 4}).run();
            }}
            className={`text-white hover:bg-purple-800 cursor-pointer ${
              editorState?.isHeading4 ? "bg-purple-500" : "bg-transparent"
            }`}
          >
            <Heading4 />
          </Button>
        </TooltipTrigger>
        <TooltipContent className=" text-gray-400">
          <p>Heading 4</p>
          <Kbd className="bg-white">Ctrl + Shift + 4</Kbd>
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            accessKey="5"
            onClick={() => {
              editor?.chain().focus().toggleHeading({level: 5}).run();
            }}
            className={`text-white hover:bg-purple-800 cursor-pointer ${
              editorState?.isHeading5 ? "bg-purple-500" : "bg-transparent"
            }`}
          >
            <Heading5 />
          </Button>
        </TooltipTrigger>
        <TooltipContent className=" text-gray-400">
          <p>Heading 5</p>
          <Kbd className="bg-white">Ctrl + Shift + 5</Kbd>
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            accessKey="6"
            onClick={() => {
              editor?.chain().focus().toggleHeading({level: 6}).run();
            }}
            className={`text-white hover:bg-purple-800 cursor-pointer ${
              editorState?.isHeading6 ? "bg-purple-500" : "bg-transparent"
            }`}
          >
            <Heading6 />
          </Button>
        </TooltipTrigger>
        <TooltipContent className=" text-gray-400">
          <p>Heading 6</p>
          <Kbd className="bg-white">Ctrl + Shift + 6</Kbd>
        </TooltipContent>
      </Tooltip>
    </>
  );
}

export default HeadingButtons;
