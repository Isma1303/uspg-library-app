import { useState, useEffect } from "react"
import { RiExchangeLine, RiAddLine, RiSearchLine, RiMore2Fill, RiCalendarTodoLine, RiErrorWarningLine, RiEditLine, RiDeleteBin7Line } from "@remixicon/react"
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
import { cn } from "@/lib/utils"
import { useFetchData } from "../hooks/useFetchData"
import { LoansService } from "../services/loans.service"
import { UsersService } from "../../admin/services/users.service"
import { Spinner } from "@/components/ui/spinner"
import { Modal } from "@/components/ui/modal"
import { ConfirmDialog } from "@/components/ui/confirm-dialog"
import type { ILoan } from "../interfaces/loan.interface"

const loansService = new LoansService()
const usersService = new UsersService()

const initialForm = {
    user_id: 0,
    loan_dt: new Date().toISOString().split('T')[0],
    due_dt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status_cd: "ACT",
    observations_tx: 1
}

export const LoansPage = () => {
    const { data: loans, loading, error, refresh } = useFetchData(() => loansService.getAllLoans())
    const [users, setUsers] = useState<any[]>([])
    const [searchTerm, setSearchTerm] = useState("")

    // UI State
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isDeleteOpen, setIsDeleteOpen] = useState(false)
    const [selectedLoan, setSelectedLoan] = useState<ILoan | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    // Form State
    const [form, setForm] = useState(initialForm)

    useEffect(() => {
        usersService.usersInfo().then((res: any) => setUsers(res)).catch(console.error)
    }, [])

    const handleOpenCreate = () => {
        setSelectedLoan(null)
        setForm(initialForm)
        setIsModalOpen(true)
    }

    const handleOpenEdit = (loan: ILoan) => {
        setSelectedLoan(loan)
        setForm({
            user_id: loan.user_id,
            loan_dt: loan.loan_dt ? new Date(loan.loan_dt).toISOString().split('T')[0] : "",
            due_dt: loan.due_dt ? new Date(loan.due_dt).toISOString().split('T')[0] : "",
            status_cd: loan.status_cd,
            observations_tx: loan.observations_tx
        })
        setIsModalOpen(true)
    }

    const handleOpenDelete = (loan: ILoan) => {
        setSelectedLoan(loan)
        setIsDeleteOpen(true)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        try {
            const payload: any = {
                ...form,
                loan_dt: new Date(form.loan_dt),
                due_dt: new Date(form.due_dt),
            }
            if (selectedLoan) {
                payload.return_dt = selectedLoan.return_dt ? new Date(selectedLoan.return_dt) : new Date()
                await loansService.updateLoan(selectedLoan.loan_id, payload)
            } else {
                await loansService.createLoan(payload)
            }
            setIsModalOpen(false)
            refresh()
        } catch (err) {
            console.error(err)
            alert("Error al guardar el préstamo")
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleDelete = async () => {
        if (!selectedLoan) return
        try {
            await loansService.deleteLoan(selectedLoan.loan_id)
            refresh()
        } catch (err) {
            console.error(err)
            alert("Error al eliminar el préstamo")
        }
    }

    const filteredLoans = loans.filter(l => 
        l.loan_id.toString().includes(searchTerm) || 
        l.user_id.toString().includes(searchTerm)
    )

    const stats = [
        { label: 'Total Préstamos', value: loans.length.toString(), icon: RiExchangeLine, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'En Curso', value: loans.filter(l => l.status_cd === 'ACT').length.toString(), icon: RiCalendarTodoLine, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { label: 'Vencidos', value: loans.filter(l => l.status_cd === 'VEN').length.toString(), icon: RiErrorWarningLine, color: 'text-red-600', bg: 'bg-red-50' },
    ]

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h2 className="text-2xl font-semibold tracking-tight text-gray-900">Gestión de Préstamos</h2>
                    <p className="text-gray-500 text-sm">Monitorea y administra los préstamos de libros activos.</p>
                </div>
                <Button 
                    onClick={handleOpenCreate}
                    className="bg-gray-900 text-white hover:bg-gray-800 transition-all active:scale-[0.98]"
                >
                    <RiAddLine className="mr-2 w-4 h-4" />
                    Nuevo Préstamo
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {stats.map((stat, i) => (
                    <Card key={i} className="border-gray-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{stat.label}</p>
                                    <h3 className="text-2xl font-bold text-gray-900">{loading ? '...' : stat.value}</h3>
                                </div>
                                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shrink-0", stat.bg)}>
                                    <stat.icon className={cn("w-6 h-6", stat.color)} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card className="overflow-hidden border-gray-200 shadow-sm">
                <CardHeader className="border-b border-gray-100 bg-white/50 p-4">
                    <div className="flex items-center gap-4">
                        <div className="relative flex-1 max-w-sm">
                            <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <Input 
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                className="pl-9 bg-white border-gray-200 focus:ring-1 focus:ring-gray-900 transition-all text-sm h-9" 
                                placeholder="Buscar préstamos por ID o usuario..." 
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center p-12 space-y-4">
                            <Spinner className="w-8 h-8 text-gray-900" />
                            <p className="text-sm text-gray-500 animate-pulse">Cargando préstamos...</p>
                        </div>
                    ) : error ? (
                        <div className="flex flex-col items-center justify-center p-12 text-center text-amber-500">
                            <RiErrorWarningLine className="w-10 h-10 mb-2" />
                            <p className="text-sm font-medium">{error}</p>
                            <Button variant="outline" size="sm" className="mt-4" onClick={() => refresh()}>Reintentar</Button>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader className="bg-gray-50/50">
                                <TableRow>
                                    <TableHead className="font-semibold text-gray-900">Usuario</TableHead>
                                    <TableHead className="font-semibold text-gray-900">Fecha Préstamo</TableHead>
                                    <TableHead className="font-semibold text-gray-900">Fecha Entrega</TableHead>
                                    <TableHead className="font-semibold text-gray-900 text-center">Estado</TableHead>
                                    <TableHead className="text-right font-semibold text-gray-900 pr-6">Acciones</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredLoans.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={6} className="h-32 text-center text-gray-500">
                                            No hay préstamos registrados.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredLoans.map((loan) => (
                                        <TableRow key={loan.loan_id} className="group">
                                            <TableCell className="text-gray-600">Usuario #{loan.user_id}</TableCell>
                                            <TableCell className="text-gray-500">{loan.loan_dt ? new Date(loan.loan_dt).toLocaleDateString() : 'N/A'}</TableCell>
                                            <TableCell className="text-gray-500 font-medium">
                                                {loan.due_dt ? new Date(loan.due_dt).toLocaleDateString() : 'N/A'}
                                            </TableCell>
                                            <TableCell className="text-center">
                                                <span className={cn(
                                                    "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                                                    loan.status_cd === 'ACT' 
                                                        ? "bg-emerald-50 text-emerald-600 border-emerald-100" 
                                                        : loan.status_cd === 'VEN'
                                                        ? "bg-red-50 text-red-600 border-red-100"
                                                        : "bg-amber-50 text-amber-600 border-amber-100"
                                                )}>
                                                    {loan.status_cd}
                                                </span>
                                            </TableCell>
                                            <TableCell className="text-right pr-6">
                                                <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Button 
                                                        variant="ghost" 
                                                        size="icon" 
                                                        onClick={() => handleOpenEdit(loan)}
                                                        className="text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-all"
                                                    >
                                                        <RiEditLine className="w-4 h-4" />
                                                    </Button>
                                                    <Button 
                                                        variant="ghost" 
                                                        size="icon" 
                                                        onClick={() => handleOpenDelete(loan)}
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
                title={selectedLoan ? "Editar Préstamo" : "Nuevo Préstamo"}
                className="max-w-md"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-gray-700">Usuario</label>
                        <select 
                            required
                            value={form.user_id}
                            onChange={e => setForm({...form, user_id: Number(e.target.value)})}
                            className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none focus:ring-1 focus:ring-gray-900 transition-all"
                        >
                            <option value={0}>Seleccionar usuario...</option>
                            {users.map(u => (
                                <option key={u.user_id} value={u.user_id}>{u.user_nm || `Usuario #${u.user_id}`}</option>
                            ))}
                        </select>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-gray-700">Fecha Préstamo</label>
                            <Input 
                                type="date"
                                required
                                value={form.loan_dt}
                                onChange={e => setForm({...form, loan_dt: e.target.value})}
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-gray-700">Fecha Entrega</label>
                            <Input 
                                type="date"
                                required
                                value={form.due_dt}
                                onChange={e => setForm({...form, due_dt: e.target.value})}
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-gray-700">Estado</label>
                        <select 
                            required
                            value={form.status_cd}
                            onChange={e => setForm({...form, status_cd: e.target.value})}
                            className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none focus:ring-1 focus:ring-gray-900 transition-all"
                        >
                            <option value="ACT">Activo</option>
                            <option value="VEN">Vencido</option>
                            <option value="DEV">Devuelto</option>
                        </select>
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                        <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                        <Button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="bg-gray-900 text-white hover:bg-gray-800"
                        >
                            {isSubmitting ? "Guardando..." : "Guardar Préstamo"}
                        </Button>
                    </div>
                </form>
            </Modal>

            <ConfirmDialog 
                isOpen={isDeleteOpen}
                onClose={() => setIsDeleteOpen(false)}
                onConfirm={handleDelete}
                message={`¿Estás seguro de que quieres eliminar el préstamo #${selectedLoan?.loan_id}?`}
            />
        </div>
    )
}

