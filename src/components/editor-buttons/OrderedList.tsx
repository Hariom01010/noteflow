import { Editor, useEditorState } from "@tiptap/react";
import { Button } from "../ui/button";
import { Tooltip, TooltipTrigger } from "../ui/tooltip";
import { ListOrdered } from "lucide-react";

function OrderedList({ editor }: { editor: Editor | null }) {
  const editorState = useEditorState({
    editor,
    selector: (ctx) => {
      return {
        isOrderedListActive: ctx.editor?.isActive("orderedList") ?? false,
      };
    },
  });
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          onClick={() => editor?.chain().focus().toggleOrderedList().run()}
          className={`text-white hover:bg-purple-800 cursor-pointer ${
            editorState?.isOrderedListActive ? "bg-purple-500" : "bg-transparent"
          }`}
        >
          <ListOrdered />
        </Button>
      </TooltipTrigger>
    </Tooltip>
  );
}

export default OrderedList;
