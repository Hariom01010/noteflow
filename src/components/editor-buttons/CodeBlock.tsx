import { Code } from "lucide-react"
import { Button } from "../ui/button"
import { Tooltip, TooltipTrigger } from "../ui/tooltip"
import { Editor, useEditorState } from "@tiptap/react"

function CodeBlock({ editor }: { editor: Editor | null }) {
    const editorState = useEditorState({editor, selector: (ctx)=>{return {isCodeBlockActive: ctx.editor?.isActive("codeBlock") ?? false}}})
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          onClick={() => editor?.chain().focus().toggleCodeBlock().run()}
          className={`text-white hover:bg-purple-800 cursor-pointer ${
            editorState?.isCodeBlockActive ? "bg-purple-500" : "bg-transparent"
          }`}
        >
          <Code />
        </Button>
      </TooltipTrigger>
    </Tooltip>
  )
}

export default CodeBlock
