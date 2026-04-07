import { useState } from "react"
import { RiUserLine, RiAddLine, RiSearchLine, RiMore2Fill, RiErrorWarningLine, RiEditLine, RiDeleteBin7Line } from "@remixicon/react"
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
import { AuthorsService } from "../services/authors.service"
import { Spinner } from "@/components/ui/spinner"
import { Modal } from "@/components/ui/modal"
import { ConfirmDialog } from "@/components/ui/confirm-dialog"
import type { IAuthor } from "../interfaces/author.interface"

const authorsService = new AuthorsService()

const initialForm = {
    author_nm: ""
}

export const AuthorsPage = () => {
  const { data: authors, loading, error, refresh } = useFetchData(() => authorsService.getAllAuthors())
  const [searchTerm, setSearchTerm] = useState("")
  
  // UI State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [selectedAuthor, setSelectedAuthor] = useState<IAuthor | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // Form State
  const [form, setForm] = useState(initialForm)

  const handleOpenCreate = () => {
    setSelectedAuthor(null)
    setForm(initialForm)
    setIsModalOpen(true)
  }

  const handleOpenEdit = (author: IAuthor) => {
    setSelectedAuthor(author)
    setForm({
        author_nm: author.author_nm
    })
    setIsModalOpen(true)
  }

  const handleOpenDelete = (author: IAuthor) => {
    setSelectedAuthor(author)
    setIsDeleteOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
        if (selectedAuthor) {
            await authorsService.updateAuthor(selectedAuthor.author_id, form)
        } else {
            await authorsService.createAuthor(form as any)
        }
        setIsModalOpen(false)
        refresh()
    } catch (err) {
        console.error(err)
        alert("Error al guardar el autor")
    } finally {
        setIsSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!selectedAuthor) return
    try {
        await authorsService.deleteAuthor(selectedAuthor.author_id)
        refresh()
    } catch (err) {
        console.error(err)
        alert("Error al eliminar el autor")
    }
  }

  const filteredAuthors = authors.filter(a => 
    a.author_nm.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900">Autores</h2>
          <p className="text-gray-500 text-sm">Gestiona la lista de autores y sus biografías.</p>
        </div>
        <Button 
            onClick={handleOpenCreate}
            className="bg-gray-900 text-white hover:bg-gray-800 transition-all active:scale-[0.98]"
        >
          <RiAddLine className="mr-2 w-4 h-4" />
          Añadir Autor
        </Button>
      </div>

      <Card className="overflow-hidden border-gray-200 shadow-sm transition-all hover:shadow-md">
        <CardHeader className="border-b border-gray-100 bg-white/50 p-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
                <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input 
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full h-9 pl-9 pr-3 bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900 transition-all text-sm" 
                    placeholder="Buscar autores por nombre..." 
                />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex flex-col items-center justify-center p-12 space-y-4">
                <Spinner className="w-8 h-8 text-gray-900" />
                <p className="text-sm text-gray-500 animate-pulse">Cargando autores...</p>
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
                  <TableHead className="font-semibold text-gray-900">Nombre</TableHead>
                  <TableHead className="text-right font-semibold text-gray-900">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAuthors.length === 0 ? (
                    <TableRow>
                        <TableCell colSpan={3} className="h-32 text-center text-gray-500">
                            No se encontraron autores.
                        </TableCell>
                    </TableRow>
                ) : (
                    filteredAuthors.map((author) => (
                    <TableRow key={author.author_id} className="group">
                        <TableCell className="font-medium">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0 group-hover:bg-white transition-colors">
                                <RiUserLine className="w-5 h-5 text-gray-400 group-hover:text-gray-900 transition-colors" />
                            </div>
                            <span className="text-gray-900">{author.author_nm}</span>
                        </div>
                        </TableCell>
                        <TableCell className="text-right">
                            <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    onClick={() => handleOpenEdit(author)}
                                    className="text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-all"
                                >
                                    <RiEditLine className="w-4 h-4" />
                                </Button>
                                <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    onClick={() => handleOpenDelete(author)}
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
          title={selectedAuthor ? "Editar Autor" : "Nuevo Autor"}
          className="max-w-md"
      >
          <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700">Nombre del Autor</label>
                  <Input 
                      required
                      value={form.author_nm}
                      onChange={e => setForm({author_nm: e.target.value})}
                      placeholder="Ej: Gabriel García Márquez" 
                  />
              </div>
              
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                  <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                  <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="bg-gray-900 text-white hover:bg-gray-800"
                  >
                      {isSubmitting ? "Guardando..." : "Guardar Autor"}
                  </Button>
              </div>
          </form>
      </Modal>

      <ConfirmDialog 
          isOpen={isDeleteOpen}
          onClose={() => setIsDeleteOpen(false)}
          onConfirm={handleDelete}
          message={`¿Estás seguro de que quieres eliminar al autor "${selectedAuthor?.author_nm}"?`}
      />
    </div>
  )
}

