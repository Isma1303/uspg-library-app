import { RiSettings4Line, RiShieldLine, RiNotification3Line, RiDatabase2Line } from "@remixicon/react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export const SettingsPage = () => {
    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-2">Ajustes</h2>
                <p className="text-gray-500">Configura las preferencias de tu sistema y cuenta.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-gray-200">
                    <CardHeader>
                        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center mb-4">
                            <RiShieldLine className="w-6 h-6 text-gray-900" />
                        </div>
                        <CardTitle>Seguridad</CardTitle>
                        <CardDescription>Gestiona tu contraseña y sesiones activas.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button variant="outline" className="w-full justify-start">Cambiar Contraseña</Button>
                        <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50">Cerrar todas las sesiones</Button>
                    </CardContent>
                </Card>

                <Card className="border-gray-200">
                    <CardHeader>
                        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center mb-4">
                            <RiNotification3Line className="w-6 h-6 text-gray-900" />
                        </div>
                        <CardTitle>Notificaciones</CardTitle>
                        <CardDescription>Configura cómo recibes las alertas de préstamos.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-2 border rounded-lg">
                            <span className="text-sm font-medium">Correos electrónicos</span>
                            <div className="w-10 h-6 bg-gray-900 rounded-full" />
                        </div>
                        <div className="flex items-center justify-between p-2 border rounded-lg">
                            <span className="text-sm font-medium">Alertas del sistema</span>
                            <div className="w-10 h-6 bg-gray-200 rounded-full" />
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-gray-200">
                    <CardHeader>
                        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center mb-4">
                            <RiDatabase2Line className="w-6 h-6 text-gray-900" />
                        </div>
                        <CardTitle>Datos y Backup</CardTitle>
                        <CardDescription>Exporta la base de datos de libros y usuarios.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button variant="outline" className="w-full justify-start">Exportar CSV</Button>
                        <Button variant="outline" className="w-full justify-start">Exportar JSON</Button>
                    </CardContent>
                </Card>

                <Card className="border-gray-200">
                    <CardHeader>
                        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center mb-4">
                            <RiSettings4Line className="w-6 h-6 text-gray-900" />
                        </div>
                        <CardTitle>General</CardTitle>
                        <CardDescription>Configuración básica del sistema de biblioteca.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Nombre del Sistema</label>
                            <input className="w-full p-2 border rounded-lg text-sm" placeholder="USPG Library" readOnly />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
