import React from 'react'
import { Modal } from './modal'
import { Button } from './button'
import { RiAlertLine } from "@remixicon/react"

interface ConfirmDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title?: string
  message?: string
  confirmText?: string
  cancelText?: string
  variant?: 'danger' | 'warning' | 'info'
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirmar eliminación",
  message = "¿Estás seguro de que deseas eliminar este registro? Esta acción no se puede deshacer.",
  confirmText = "Eliminar",
  cancelText = "Cancelar",
  variant = 'danger'
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} className="max-w-sm">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center",
          variant === 'danger' ? "bg-red-50 text-red-500" : "bg-amber-50 text-amber-500"
        )}>
          <RiAlertLine className="w-6 h-6" />
        </div>
        
        <p className="text-gray-500 leading-relaxed">{message}</p>
        
        <div className="flex gap-3 w-full mt-2">
          <Button variant="outline" className="flex-1" onClick={onClose}>{cancelText}</Button>
          <Button 
            className={cn(
              "flex-1",
              variant === 'danger' ? "bg-red-600 hover:bg-red-700 text-white" : "bg-amber-600 hover:bg-amber-700 text-white"
            )}
            onClick={() => {
              onConfirm()
              onClose()
            }}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  )
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(' ')
}
