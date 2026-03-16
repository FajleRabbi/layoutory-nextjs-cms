'use client'

import { useEditor, EditorContent, Editor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Heading from '@tiptap/extension-heading'
import LinkExtension from '@tiptap/extension-link'
import ImageExtension from '@tiptap/extension-image'
import { useCallback, useEffect } from 'react'
import {
    Bold,
    Italic,
    Strikethrough,
    List,
    ListOrdered,
    Link as LinkIcon,
    Image as ImageIcon,
    Heading1,
    Heading2,
    Heading3,
    Quote,
    Code,
    Undo,
    Redo,
} from 'lucide-react'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'

interface EditorProps {
    value: string
    onChange: (value: string) => void
    disabled?: boolean
}

const MenuBar = ({ editor }: { editor: Editor | null }) => {
    if (!editor) {
        return null
    }

    const setLink = useCallback(() => {
        const previousUrl = editor.getAttributes('link').href
        const url = window.prompt('URL', previousUrl)

        if (url === null) {
            return
        }

        if (url === '') {
            editor.chain().focus().extendMarkRange('link').unsetLink().run()
            return
        }

        editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
    }, [editor])

    const addImage = useCallback(() => {
        const url = window.prompt('Image URL')
        if (url) {
            editor.chain().focus().setImage({ src: url }).run()
        }
    }, [editor])

    return (
        <div className="flex flex-wrap items-center gap-1 border-b border-border/40 bg-muted/40 p-2 sticky top-0 z-10 backdrop-blur-md rounded-t-xl">
            <ToggleGroup type="multiple" className="justify-start">
                <ToggleGroupItem
                    value="bold"
                    aria-label="Toggle bold"
                    data-state={editor.isActive('bold') ? 'on' : 'off'}
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    className="h-8 w-8 p-0"
                >
                    <Bold className="h-4 w-4" />
                </ToggleGroupItem>
                <ToggleGroupItem
                    value="italic"
                    aria-label="Toggle italic"
                    data-state={editor.isActive('italic') ? 'on' : 'off'}
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    className="h-8 w-8 p-0"
                >
                    <Italic className="h-4 w-4" />
                </ToggleGroupItem>
                <ToggleGroupItem
                    value="strike"
                    aria-label="Toggle strikethrough"
                    data-state={editor.isActive('strike') ? 'on' : 'off'}
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                    className="h-8 w-8 p-0"
                >
                    <Strikethrough className="h-4 w-4" />
                </ToggleGroupItem>
                <ToggleGroupItem
                    value="code"
                    aria-label="Toggle code"
                    data-state={editor.isActive('code') ? 'on' : 'off'}
                    onClick={() => editor.chain().focus().toggleCode().run()}
                    className="h-8 w-8 p-0"
                >
                    <Code className="h-4 w-4" />
                </ToggleGroupItem>
            </ToggleGroup>

            <Separator orientation="vertical" className="h-6 mx-1 bg-border/40" />

            <ToggleGroup type="single" className="justify-start">
                <ToggleGroupItem
                    value="h1"
                    aria-label="Toggle heading 1"
                    data-state={editor.isActive('heading', { level: 1 }) ? 'on' : 'off'}
                    onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                    className="h-8 w-8 p-0"
                >
                    <Heading1 className="h-4 w-4" />
                </ToggleGroupItem>
                <ToggleGroupItem
                    value="h2"
                    aria-label="Toggle heading 2"
                    data-state={editor.isActive('heading', { level: 2 }) ? 'on' : 'off'}
                    onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                    className="h-8 w-8 p-0"
                >
                    <Heading2 className="h-4 w-4" />
                </ToggleGroupItem>
                <ToggleGroupItem
                    value="h3"
                    aria-label="Toggle heading 3"
                    data-state={editor.isActive('heading', { level: 3 }) ? 'on' : 'off'}
                    onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                    className="h-8 w-8 p-0"
                >
                    <Heading3 className="h-4 w-4" />
                </ToggleGroupItem>
            </ToggleGroup>

            <Separator orientation="vertical" className="h-6 mx-1 bg-border/40" />

            <div className="flex gap-1">
                <Toggle
                    size="sm"
                    pressed={editor.isActive('bulletList')}
                    onPressedChange={() => editor.chain().focus().toggleBulletList().run()}
                    className="h-8 w-8 p-0"
                >
                    <List className="h-4 w-4" />
                </Toggle>
                <Toggle
                    size="sm"
                    pressed={editor.isActive('orderedList')}
                    onPressedChange={() => editor.chain().focus().toggleOrderedList().run()}
                    className="h-8 w-8 p-0"
                >
                    <ListOrdered className="h-4 w-4" />
                </Toggle>
                <Toggle
                    size="sm"
                    pressed={editor.isActive('blockquote')}
                    onPressedChange={() => editor.chain().focus().toggleBlockquote().run()}
                    className="h-8 w-8 p-0"
                >
                    <Quote className="h-4 w-4" />
                </Toggle>
            </div>

            <Separator orientation="vertical" className="h-6 mx-1 bg-border/40" />

            <div className="flex gap-1">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={setLink}
                    className={cn("h-8 w-8", editor.isActive('link') && "bg-muted")}
                >
                    <LinkIcon className="h-4 w-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={addImage}
                    className="h-8 w-8"
                >
                    <ImageIcon className="h-4 w-4" />
                </Button>
            </div>

            <Separator orientation="vertical" className="h-6 mx-1 bg-border/40" />

            <div className="flex gap-1 ml-auto">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => editor.chain().focus().undo().run()}
                    disabled={!editor.can().chain().focus().undo().run()}
                    className="h-8 w-8"
                >
                    <Undo className="h-4 w-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => editor.chain().focus().redo().run()}
                    disabled={!editor.can().chain().focus().redo().run()}
                    className="h-8 w-8"
                >
                    <Redo className="h-4 w-4" />
                </Button>
            </div>
        </div>
    )
}

export function ContentEditor({ value, onChange, disabled }: EditorProps) {
    const editor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit,
            Heading.configure({
                levels: [1, 2, 3],
            }),
            LinkExtension.configure({
                openOnClick: false,
                HTMLAttributes: {
                    class: 'text-primary underline decoration-primary underline-offset-4',
                },
            }),
            ImageExtension.configure({
                HTMLAttributes: {
                    class: 'rounded-lg max-w-full my-4 border border-border shadow-sm',
                },
            }),
        ],
        content: value,
        editable: !disabled,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML())
        },
        editorProps: {
            attributes: {
                class: 'prose prose-sm sm:prose-base dark:prose-invert max-w-none focus:outline-none min-h-[300px] px-6 py-6 [&_h1]:text-3xl [&_h1]:font-bold [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:text-xl [&_h3]:font-bold [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_blockquote]:italic [&_pre]:bg-muted [&_pre]:p-4 [&_pre]:rounded-lg [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded',
            },
        },
    })

    // Update content when value changes externally
    useEffect(() => {
        if (editor && value !== editor.getHTML()) {
            editor.commands.setContent(value)
        }
    }, [value, editor])

    return (
        <div className="w-full flex flex-col border border-border/50 rounded-xl bg-background/50 backdrop-blur-xl shadow-xl shadow-primary/5 focus-within:border-primary/50 transition-colors">
            <MenuBar editor={editor} />
            <div className="flex-1 overflow-y-auto w-full prose-container">
                <EditorContent editor={editor} />
            </div>
        </div>
    )
}
