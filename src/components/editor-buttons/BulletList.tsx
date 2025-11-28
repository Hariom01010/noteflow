import { Editor, useEditorState } from "@tiptap/react";
import { Button } from "../ui/button";
import { Tooltip, TooltipTrigger } from "../ui/tooltip";
import { ListIcon } from "lucide-react";

function BulletList({ editor }: { editor: Editor | null }) {
  const editorState = useEditorState({
    editor,
    selector: (ctx) => {
      return { isListActive: ctx.editor?.isActive("bulletList") ?? false };
    },
  });

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          onClick={() =>
            editor?.chain().focus().toggleList("bulletList", "listItem").run()
          }
          className={`text-white hover:bg-purple-800 cursor-pointer ${
            editorState?.isListActive ? "bg-purple-500" : "bg-transparent"
          }`}
        >
          <ListIcon />
        </Button>
      </TooltipTrigger>
    </Tooltip>
  );
}

export default BulletList;
