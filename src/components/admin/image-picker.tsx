"use client"

import { useState, useEffect, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog'
import { Loader2, Upload, FileImage, Image as ImageIcon, Trash } from 'lucide-react'
import { ScrollArea } from '@/components/ui/scroll-area'
import Image from 'next/image'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'

export function ImagePicker({ value, onChange, label = "Select Image" }: { value: string, onChange: (url: string) => void, label?: string }) {
    const supabase = createClient()
    const [open, setOpen] = useState(false)
    const [files, setFiles] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const [uploading, setUploading] = useState(false)
    const [isDragging, setIsDragging] = useState(false)
    const [selectedFile, setSelectedFile] = useState<any | null>(null)
    const fileInputRef = useRef<HTMLInputElement>(null)

    const fetchMedia = async () => {
        setLoading(true)
        const { data, error } = await supabase.storage.from('media').list('', {
            limit: 100,
            sortBy: { column: 'created_at', order: 'desc' },
        })

        if (!error) {
            setFiles(data?.filter(f => f.name !== '.emptyFolderPlaceholder') || [])
        }
        setLoading(false)
    }

    useEffect(() => {
        if (open) {
            fetchMedia()
            setSelectedFile(null)
        }
    }, [open])

    const getFileUrl = (fileName: string) => {
        const { data } = supabase.storage.from('media').getPublicUrl(fileName)
        return data.publicUrl
    }

    const uploadFile = async (file: File) => {
        setUploading(true)
        const fileExt = file.name.split('.').pop()
        const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`

        const { error: uploadError } = await supabase.storage.from('media').upload(fileName, file)

        if (uploadError) {
            toast.error(`Upload failed: ${uploadError.message}`)
        } else {
            toast.success('File uploaded successfully')
            await fetchMedia()
            
            // Auto-select the newly uploaded file
            const newFileUrl = getFileUrl(fileName)
            onChange(newFileUrl)
            setOpen(false)
        }

        if (fileInputRef.current) fileInputRef.current.value = ''
        setUploading(false)
    }

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = e.target.files
        if (!selectedFiles || selectedFiles.length === 0) return
        await uploadFile(selectedFiles[0])
    }

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(true)
    }

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(false)
    }

    const handleDrop = async (e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(false)

        const droppedFiles = e.dataTransfer.files
        if (!droppedFiles || droppedFiles.length === 0) return
        if (!droppedFiles[0].type.startsWith('image/')) {
            toast.error('Only image files are allowed')
            return
        }
        await uploadFile(droppedFiles[0])
    }

    const handleDelete = async (file: any, e: React.MouseEvent) => {
        e.stopPropagation()
        if (!confirm(`Are you sure you want to delete ${file.name}?`)) return

        const { error } = await supabase.storage.from('media').remove([file.name])
        if (error) {
            toast.error('Failed to delete file')
        } else {
            toast.success('File deleted successfully')
            if (selectedFile?.name === file.name) setSelectedFile(null)
            fetchMedia()
        }
    }

    const handleConfirm = () => {
        if (selectedFile) {
            onChange(getFileUrl(selectedFile.name))
        }
        setOpen(false)
    }

    return (
        <div className="flex flex-col gap-3">
            {value && (
                <div className="relative w-full max-w-sm aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                    <Image src={value} alt="Selected field image" fill className="object-cover" />
                </div>
            )}
            <div className="flex gap-2 text-sm">
                <Input value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder="https://..." className="bg-white dark:bg-slate-900/50" />
                
                {value && (
                    <Button 
                        variant="outline" 
                        onClick={() => onChange('')} 
                        className="shrink-0 gap-2 text-destructive hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
                    >
                        <Trash className="h-4 w-4" /> Remove
                    </Button>
                )}

                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button variant="secondary" className="shrink-0 gap-2">
                            <ImageIcon className="h-4 w-4" /> {label}
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
                        <DialogHeader className="shrink-0 flex flex-row items-center justify-between">
                            <DialogTitle>Media Library</DialogTitle>
                            <div className="pr-8">
                                <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                                <Button onClick={() => fileInputRef.current?.click()} disabled={uploading} size="sm" className="gap-2">
                                    {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                                    Upload New
                                </Button>
                            </div>
                        </DialogHeader>

                        <div 
                            className="flex-1 relative flex flex-col min-h-[200px]"
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                        >
                            {isDragging && (
                                <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-indigo-50/90 dark:bg-indigo-900/20 backdrop-blur-sm rounded-md border-2 border-dashed border-indigo-500">
                                    <Upload className="h-10 w-10 mb-4 text-indigo-500 animate-bounce" />
                                    <p className="text-lg font-semibold text-indigo-600 dark:text-indigo-400">Drop image to upload</p>
                                </div>
                            )}
                            <ScrollArea className={`flex-1 bg-slate-50 dark:bg-slate-900/50 rounded-md border p-4 ${isDragging ? 'border-primary' : 'border-slate-200 dark:border-slate-800'}`}>
                                {loading ? (
                                    <div className="flex justify-center items-center h-48">
                                        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                                    </div>
                                ) : files.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center h-48 text-muted-foreground">
                                        <FileImage className="h-10 w-10 mb-4 opacity-50" />
                                        <p>No images found in library.</p>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                                        {files.map((file, idx) => {
                                            if (!file.metadata?.mimetype?.startsWith('image/')) return null;
                                            const isSelected = selectedFile?.name === file.name;
                                            return (
                                                <div 
                                                    key={idx} 
                                                    onClick={() => setSelectedFile(file)}
                                                    className={`relative aspect-square rounded-lg border-2 cursor-pointer overflow-hidden transition-all group ${isSelected ? 'border-primary ring-2 ring-primary/20 shadow-md' : 'border-transparent hover:border-primary/50'}`}
                                                >
                                                    <Image src={getFileUrl(file.name)} alt={file.name} fill className="object-cover" sizes="200px" />
                                                    <button 
                                                        type="button"
                                                        onClick={(e) => handleDelete(file, e)}
                                                        className={`absolute top-2 right-2 p-1.5 bg-destructive text-destructive-foreground rounded-md shadow-sm hover:bg-destructive/90 transition-all z-10 ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100'}`}
                                                        title="Delete image"
                                                    >
                                                        <Trash className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            )
                                        })}
                                    </div>
                                )}
                            </ScrollArea>
                        </div>

                        <DialogFooter className="mr-6">
                            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                            <Button onClick={handleConfirm} disabled={!selectedFile}>Select Image</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    )
}
