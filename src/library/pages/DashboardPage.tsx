import { RiBook3Line, RiUserLine, RiExchangeLine, RiPriceTag3Line, RiArrowRightUpLine } from "@remixicon/react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { useNavigate } from "react-router-dom"

export const DashboardPage = () => {
    const stats = [
        { label: 'Total Libros', value: '1,284', icon: RiBook3Line, trend: '+2.5%', color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Autores', value: '432', icon: RiUserLine, trend: '+1.2%', color: 'text-purple-600', bg: 'bg-purple-50' },
        { label: 'Categorías', value: '24', icon: RiPriceTag3Line, trend: '0%', color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { label: 'Préstamos Activos', value: '156', icon: RiExchangeLine, trend: '+5.4%', color: 'text-amber-600', bg: 'bg-amber-50' },
    ]

    const navigate = useNavigate()

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-2">Panel Principal</h2>
                <p className="text-gray-500">Bienvenido al sistema de gestión de biblioteca USPG.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <Card key={i} className="border-gray-200 shadow-sm transition-all hover:scale-[1.02] hover:shadow-md cursor-default">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm", stat.bg)}>
                                    <stat.icon className={cn("w-6 h-6", stat.color)} />
                                </div>
                                <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                                    <RiArrowRightUpLine className="w-3 h-3" />
                                    {stat.trend}
                                </div>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
                                <h3 className="text-2xl font-bold text-gray-900 tabular-nums">{stat.value}</h3>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-gray-200">
                    <CardHeader>
                        <CardTitle>Actividad Reciente</CardTitle>
                        <CardDescription>Resumen de los últimos movimientos de la biblioteca.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3].map((_, i) => (
                                <div key={i} className="flex items-center gap-4 p-3 rounded-xl border border-transparent hover:border-gray-100 hover:bg-gray-50/50 transition-all">
                                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                                        <RiExchangeLine className="w-5 h-5 text-gray-400" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-gray-900 truncate">Préstamo de "Cien Años de Soledad"</p>
                                        <p className="text-xs text-gray-500">Realizado por Juan Pérez • hace 2 horas</p>
                                    </div>
                                    <span className="text-[10px] font-bold text-emerald-600 px-2 py-0.5 bg-emerald-50 rounded-full border border-emerald-100 uppercase tracking-wider">Éxito</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-gray-200 bg-gray-900 text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <RiBook3Line className="w-40 h-40 transform rotate-12" />
                    </div>
                    <CardHeader>
                        <CardTitle className="text-white">Explorar Catálogo</CardTitle>
                        <CardDescription className="text-gray-400">Busca entre miles de títulos disponibles.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-300 mb-6">Utiliza nuestras herramientas avanzadas de búsqueda para encontrar exactamente lo que necesitas.</p>
                        <button className="w-full py-4 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-100 transition-all active:scale-[0.98]" onClick={() => navigate('/library/books')}>
                            Ir al Catálogo Completo
                        </button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
