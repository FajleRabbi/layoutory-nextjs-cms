'use client'

import { useState, useEffect, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { Loader2, Upload, FileImage, Folder, Trash, Search, Copy, Plus } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import Image from 'next/image'

export default function MediaLibraryPage() {
    const supabase = createClient()
    const fileInputRef = useRef<HTMLInputElement>(null)

    const [files, setFiles] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [uploading, setUploading] = useState(false)
    const [isDragging, setIsDragging] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedFile, setSelectedFile] = useState<any | null>(null)
    const [currentPath, setCurrentPath] = useState('') // "" means root

    const fetchMedia = async () => {
        setLoading(true)

        const { data, error } = await supabase.storage.from('media').list(currentPath, {
            limit: 100,
            offset: 0,
            sortBy: { column: 'created_at', order: 'desc' },
        })

        if (error) {
            toast.error('Failed to load media files')
            console.error(error)
        } else {
            // Filter out the `.emptyFolderPlaceholder` if we use it
            const filteredData = data?.filter(file => file.name !== '.emptyFolderPlaceholder') || []
            setFiles(filteredData)
        }
        setLoading(false)
        setSelectedFile(null)
    }

    useEffect(() => {
        fetchMedia()
    }, [currentPath])

    const handleUploadClick = () => {
        fileInputRef.current?.click()
    }

    const uploadFiles = async (fileList: FileList | null) => {
        if (!fileList || fileList.length === 0) return

        setUploading(true)

        for (let i = 0; i < fileList.length; i++) {
            const file = fileList[i]
            if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
                toast.error(`Skipping ${file.name}: Only images and videos are allowed`)
                continue
            }

            const fileExt = file.name.split('.').pop()
            const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`
            const filePath = currentPath ? `${currentPath}/${fileName}` : fileName

            const { error: uploadError } = await supabase.storage
                .from('media')
                .upload(filePath, file)

            if (uploadError) {
                toast.error(`Upload failed for ${file.name}`)
                console.error(uploadError)
            } else {
                toast.success(`${file.name} uploaded successfully`)
            }
        }

        if (fileInputRef.current) fileInputRef.current.value = ''
        setUploading(false)
        fetchMedia()
    }

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        await uploadFiles(e.target.files)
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
        await uploadFiles(e.dataTransfer.files)
    }

    const handleDelete = async (file: any) => {
        if (!confirm(`Are you sure you want to delete ${file.name}?`)) return

        const filePath = currentPath ? `${currentPath}/${file.name}` : file.name

        const { error } = await supabase.storage.from('media').remove([filePath])

        if (error) {
            toast.error('Failed to delete file')
            console.error(error)
        } else {
            toast.success('File deleted')
            fetchMedia()
            if (selectedFile?.name === file.name) setSelectedFile(null)
        }
    }

    const getFileUrl = (fileName: string) => {
        const filePath = currentPath ? `${currentPath}/${fileName}` : fileName
        const { data } = supabase.storage.from('media').getPublicUrl(filePath)
        return data.publicUrl
    }

    const copyToClipboard = (url: string) => {
        navigator.clipboard.writeText(url)
        toast.success('URL copied to clipboard')
    }

    // Filter files based on search query
    const filteredFiles = files.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()))

    return (
        <div className="flex flex-col gap-6 h-[calc(100vh-100px)] overflow-hidden">
            <div className="flex items-center justify-between shrink-0">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Media Library</h1>
                    <p className="text-muted-foreground mt-2">
                        Manage your website's images and videos.
                    </p>
                </div>

                <div className="flex gap-2">
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        multiple
                        accept="image/*,video/*"
                    />
                    <Button onClick={handleUploadClick} disabled={uploading} className="gap-2">
                        {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                        Upload File
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 xl:grid-cols-5 gap-6 h-full overflow-hidden pb-4">
                {/* Main Gallery Area */}
                <Card className="md:col-span-3 xl:col-span-4 flex flex-col h-full overflow-hidden shadow-lg border-border/50 bg-background/50 backdrop-blur-sm">
                    <CardHeader className="py-4 border-b border-border/40 shrink-0 bg-muted/20">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-2">
                                <Search className="w-4 h-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search media..."
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                    className="max-w-xs h-8 glass-input border-border/50"
                                />
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-muted-foreground font-mono bg-muted/30 px-3 py-1 rounded-md border border-border/40">
                                <span>/media{currentPath ? `/${currentPath}` : '/'}</span>
                            </div>
                        </div>
                    </CardHeader>
                    <div 
                        className="flex-1 w-full relative h-full flex flex-col"
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                    >
                        {isDragging && (
                            <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-indigo-50/90 dark:bg-indigo-900/20 backdrop-blur-sm border-2 border-dashed border-indigo-500 m-2 rounded-lg pointer-events-none">
                                <Upload className="h-12 w-12 mb-4 text-indigo-500 animate-bounce" />
                                <p className="text-xl font-semibold text-indigo-600 dark:text-indigo-400">Drop media files here</p>
                            </div>
                        )}
                        <ScrollArea className="flex-1 w-full p-4 h-full">
                            {loading ? (
                                <div className="flex justify-center items-center h-48">
                                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                                </div>
                            ) : filteredFiles.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-64 text-center border-2 border-dashed border-border/60 rounded-xl bg-muted/10">
                                    <FileImage className="h-10 w-10 text-muted-foreground mb-4 opacity-50" />
                                    <h3 className="font-semibold text-lg">No media found</h3>
                                    <p className="text-sm text-muted-foreground mt-1 max-w-sm">
                                        Upload images or videos to build out your library, or check your search term.
                                    </p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                    {filteredFiles.map((file, idx) => {
                                        const isSelected = selectedFile?.name === file.name
                                        const isFolder = !file.id && !file.metadata // Supabase specific way to identify a prefix/folder, usually id is null for folders in list() result. But standard list() returns prefixes differently depending on options. For now, simple file list.

                                        return (
                                            <div
                                                key={idx}
                                                onClick={() => setSelectedFile(file)}
                                                className={`
                                                    relative aspect-square rounded-xl overflow-hidden cursor-pointer group border-2 transition-all
                                                    ${isSelected ? 'border-primary ring-2 ring-primary/20 shadow-md' : 'border-transparent hover:border-primary/50 bg-muted/20'}
                                                `}
                                            >
                                                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors z-10" />

                                                {/* Preview image */}
                                                {file.metadata?.mimetype?.startsWith('image/') ? (
                                                    <Image
                                                        src={getFileUrl(file.name)}
                                                        alt={file.name}
                                                        fill
                                                        className="object-cover transition-transform group-hover:scale-105"
                                                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
                                                    />
                                                ) : (
                                                    <div className="flex items-center justify-center w-full h-full bg-muted/40">
                                                        <FileImage className="w-10 h-10 text-muted-foreground/60" />
                                                    </div>
                                                )}
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </ScrollArea>
                    </div>
                </Card>

                {/* Sidebar Details Panel */}
                <Card className="flex flex-col h-full overflow-hidden shadow-lg border-border/50 bg-background/50 backdrop-blur-sm">
                    <CardHeader className="py-4 border-b border-border/40 shrink-0 bg-muted/20">
                        <CardTitle className="text-base font-semibold">Attachment Details</CardTitle>
                    </CardHeader>
                    <ScrollArea className="flex-1">
                        <CardContent className="p-4 space-y-6">
                            {!selectedFile ? (
                                <div className="text-center text-muted-foreground p-6 pt-10 flex flex-col items-center">
                                    <FileImage className="w-12 h-12 mb-4 opacity-20" />
                                    <p className="text-sm">Select an item to view its details.</p>
                                </div>
                            ) : (
                                <>
                                    <div className="aspect-video w-full rounded-lg overflow-hidden relative border border-border/40 bg-black/5">
                                        {selectedFile.metadata?.mimetype?.startsWith('image/') ? (
                                            <Image
                                                src={getFileUrl(selectedFile.name)}
                                                alt={selectedFile.name}
                                                fill
                                                className="object-contain"
                                                sizes="20vw"
                                            />
                                        ) : (
                                            <div className="flex items-center justify-center w-full h-full">
                                                <FileImage className="w-8 h-8 text-muted-foreground/50" />
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-4">
                                        <div>
                                            <Label className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">File Name</Label>
                                            <p className="text-sm font-medium break-all mt-1">{selectedFile.name}</p>
                                        </div>

                                        <div>
                                            <Label className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">File Type</Label>
                                            <p className="text-sm mt-1">{selectedFile.metadata?.mimetype || 'Unknown'}</p>
                                        </div>

                                        <div>
                                            <Label className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Size</Label>
                                            <p className="text-sm mt-1">{(selectedFile.metadata?.size / 1024).toFixed(1)} KB</p>
                                        </div>

                                        <div>
                                            <Label className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Uploaded On</Label>
                                            <p className="text-sm mt-1">{new Date(selectedFile.created_at).toLocaleDateString()}</p>
                                        </div>

                                        <div className="pt-4 border-t border-border/30 space-y-3">
                                            <Button
                                                variant="secondary"
                                                className="w-full justify-start mt-2"
                                                onClick={() => copyToClipboard(getFileUrl(selectedFile.name))}
                                            >
                                                <Copy className="h-4 w-4 mr-2" />
                                                Copy URL
                                            </Button>

                                            <Button
                                                variant="outline"
                                                className="w-full justify-start text-destructive hover:bg-destructive/10 border-destructive/20"
                                                onClick={() => handleDelete(selectedFile)}
                                            >
                                                <Trash className="h-4 w-4 mr-2" />
                                                Delete Permanently
                                            </Button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </CardContent>
                    </ScrollArea>
                </Card>
            </div>
        </div>
    )
}
