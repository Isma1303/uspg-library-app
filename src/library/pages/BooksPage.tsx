import { useState, useEffect } from "react"
import { RiBook3Line, RiAddLine, RiSearchLine, RiMore2Fill, RiErrorWarningLine, RiEditLine, RiDeleteBin7Line } from "@remixicon/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { useFetchData } from "../hooks/useFetchData"
import { BooksService } from "../services/books.service"
import { CategoriesService } from "../services/categories.service"
import { Spinner } from "@/components/ui/spinner"
import { Modal } from "@/components/ui/modal"
import { ConfirmDialog } from "@/components/ui/confirm-dialog"
import type { IBook } from "../interfaces/books.interface"

const booksService = new BooksService()
const categoriesService = new CategoriesService()

const initialForm = {
    book_nm: "",
    book_cd: "",
    book_img: "",
    publication_year: new Date().getFullYear(),
    publisher_nm: "",
    book_category_id: 0,
    isbn: "",
    description_tx: ""
}

export const BooksPage = () => {
    const { data: books, loading, error, refresh } = useFetchData(() => booksService.getAllBooks())
    const [categories, setCategories] = useState<any[]>([])
    const [searchTerm, setSearchTerm] = useState("")
    
    // UI State
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isDeleteOpen, setIsDeleteOpen] = useState(false)
    const [selectedBook, setSelectedBook] = useState<IBook | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    
    // Form State
    const [form, setForm] = useState(initialForm)

    useEffect(() => {
        categoriesService.getAllCategories().then(setCategories).catch(console.error)
    }, [])

    const handleOpenCreate = () => {
        setSelectedBook(null)
        setForm(initialForm)
        setIsModalOpen(true)
    }

    const handleOpenEdit = (book: IBook) => {
        setSelectedBook(book)
        setForm({
            book_nm: book.book_nm,
            book_cd: book.book_cd,
            book_img: book.book_img,
            publication_year: book.publication_year,
            publisher_nm: book.publisher_nm,
            book_category_id: book.book_category_id,
            isbn: book.isbn,
            description_tx: book.description_tx
        })
        setIsModalOpen(true)
    }

    const handleOpenDelete = (book: IBook) => {
        setSelectedBook(book)
        setIsDeleteOpen(true)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        try {
            if (selectedBook) {
                await booksService.updateBook(selectedBook.book_id, form)
            } else {
                await booksService.createBook(form as any)
            }
            setIsModalOpen(false)
            refresh()
        } catch (err) {
            console.error(err)
            alert("Error al guardar el libro")
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleDelete = async () => {
        if (!selectedBook) return
        try {
            await booksService.deleteBook(selectedBook.book_id)
            refresh()
        } catch (err) {
            console.error(err)
            alert("Error al eliminar el libro")
        }
    }

    const filteredBooks = books.filter(b => 
        b.book_nm.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.isbn.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.book_cd.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h2 className="text-2xl font-semibold tracking-tight text-gray-900">Gestión de Libros</h2>
                    <p className="text-gray-500 text-sm">Administra el inventario de libros de la biblioteca.</p>
                </div>
                <Button 
                    onClick={handleOpenCreate}
                    className="bg-gray-900 text-white hover:bg-gray-800 transition-all active:scale-[0.98]"
                >
                    <RiAddLine className="mr-2 w-4 h-4" />
                    Nuevo Libro
                </Button>
            </div>

            <Card className="overflow-hidden border-gray-200 shadow-sm transition-all hover:shadow-md">
                <CardHeader className="border-b border-gray-100 bg-white/50 p-4">
                    <div className="flex items-center gap-4">
                        <div className="relative flex-1 max-w-sm">
                            <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <Input 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-9 bg-white border-gray-200 focus:ring-1 focus:ring-gray-900 transition-all" 
                                placeholder="Buscar libros, autores o ISBN..." 
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center p-12 space-y-4">
                            <Spinner className="w-8 h-8 text-gray-900" />
                            <p className="text-sm text-gray-500 animate-pulse">Cargando catálogo...</p>
                        </div>
                    ) : error ? (
                        <div className="flex flex-col items-center justify-center p-12 text-center">
                            <RiErrorWarningLine className="w-10 h-10 text-amber-500 mb-2" />
                            <h3 className="font-semibold text-gray-900">Error al cargar datos</h3>
                            <p className="text-sm text-gray-500 max-w-xs">{error}</p>
                            <Button variant="outline" className="mt-4" onClick={() => refresh()}>Reintentar</Button>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader className="bg-gray-50/50">
                                <TableRow>
                                    <TableHead className="font-semibold text-gray-900">Título</TableHead>
                                    <TableHead className="font-semibold text-gray-900">Código</TableHead>
                                    <TableHead className="font-semibold text-gray-900">Año</TableHead>
                                    <TableHead className="font-semibold text-gray-900">ISBN</TableHead>
                                    <TableHead className="text-right font-semibold text-gray-900">Acciones</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredBooks.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-32 text-center text-gray-500">
                                            No se encontraron libros.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredBooks.map((book) => (
                                        <TableRow key={book.book_id} className="group">
                                            <TableCell className="font-medium">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0 group-hover:bg-white transition-colors overflow-hidden">
                                                        {book.book_img ? (
                                                            <img src={book.book_img} alt={book.book_nm} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <RiBook3Line className="w-5 h-5 text-gray-400 group-hover:text-gray-900 transition-colors" />
                                                        )}
                                                    </div>
                                                    <span className="text-gray-900">{book.book_nm}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-gray-600 font-mono text-xs">{book.book_cd}</TableCell>
                                            <TableCell className="text-gray-500">{book.publication_year}</TableCell>
                                            <TableCell className="text-gray-500 font-mono text-xs">{book.isbn}</TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Button 
                                                        variant="ghost" 
                                                        size="icon" 
                                                        onClick={() => handleOpenEdit(book)}
                                                        className="text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-all"
                                                    >
                                                        <RiEditLine className="w-4 h-4" />
                                                    </Button>
                                                    <Button 
                                                        variant="ghost" 
                                                        size="icon" 
                                                        onClick={() => handleOpenDelete(book)}
                                                        className="text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all"
                                                    >
                                                        <RiDeleteBin7Line className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>

            <Modal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                title={selectedBook ? "Editar Libro" : "Nuevo Libro"}
                className="max-w-2xl"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="col-span-full space-y-1.5">
                            <label className="text-sm font-medium text-gray-700">Título del Libro</label>
                            <Input 
                                required
                                value={form.book_nm}
                                onChange={e => setForm({...form, book_nm: e.target.value})}
                                placeholder="Ej: Cien Años de Soledad" 
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-gray-700">Código</label>
                            <Input 
                                required
                                value={form.book_cd}
                                onChange={e => setForm({...form, book_cd: e.target.value})}
                                placeholder="LIBR-001" 
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-gray-700">Categoría</label>
                            <select 
                                required
                                value={form.book_category_id}
                                onChange={e => setForm({...form, book_category_id: Number(e.target.value)})}
                                className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none focus:ring-1 focus:ring-gray-900 transition-all"
                            >
                                <option value={0}>Seleccionar categoría...</option>
                                {categories.map(c => (
                                    <option key={c.book_category_id} value={c.book_category_id}>{c.book_category_nm}</option>
                                ))}
                            </select>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-gray-700">ISBN</label>
                            <Input 
                                required
                                value={form.isbn}
                                onChange={e => setForm({...form, isbn: e.target.value})}
                                placeholder="978-3-16-148410-0" 
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-gray-700">Año de Publicación</label>
                            <Input 
                                type="number"
                                required
                                value={form.publication_year}
                                onChange={e => setForm({...form, publication_year: Number(e.target.value)})}
                                placeholder="2024" 
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-gray-700">Editorial</label>
                            <Input 
                                required
                                value={form.publisher_nm}
                                onChange={e => setForm({...form, publisher_nm: e.target.value})}
                                placeholder="Alfaguara" 
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-gray-700">URL de Imagen</label>
                            <Input 
                                value={form.book_img}
                                onChange={e => setForm({...form, book_img: e.target.value})}
                                placeholder="https://..." 
                            />
                        </div>
                        <div className="col-span-full space-y-1.5">
                            <label className="text-sm font-medium text-gray-700">Descripción</label>
                            <textarea 
                                value={form.description_tx}
                                onChange={e => setForm({...form, description_tx: e.target.value})}
                                className="w-full min-h-[100px] p-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none focus:ring-1 focus:ring-gray-900 transition-all"
                                placeholder="Breve resumen del libro..."
                            />
                        </div>
                    </div>
                    
                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                        <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                        <Button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="bg-gray-900 text-white hover:bg-gray-800"
                        >
                            {isSubmitting ? "Guardando..." : "Guardar Libro"}
                        </Button>
                    </div>
                </form>
            </Modal>

            <ConfirmDialog 
                isOpen={isDeleteOpen}
                onClose={() => setIsDeleteOpen(false)}
                onConfirm={handleDelete}
                message={`¿Estás seguro de que quieres eliminar "${selectedBook?.book_nm}"?`}
            />
        </div>
    )
}

