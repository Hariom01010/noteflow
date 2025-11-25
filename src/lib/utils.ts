import { clsx, type ClassValue } from "clsx"
import { useNavigate } from "react-router"
import { twMerge } from "tailwind-merge"
import {v4 as uuidv4} from "uuid"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export function GenerateNoteId(){
  const navigate = useNavigate()
  const result = uuidv4()
  navigate(`/notes/${result}`)
  console.log(result)
}