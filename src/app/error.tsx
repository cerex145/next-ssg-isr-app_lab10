"use client"; // Es obligatorio que los Error Boundaries sean componentes de cliente

import { useEffect } from "react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Aquí puedes registrar el error en un servicio de monitoreo
        console.error("Error capturado en el navegador:", error);
    }, [error]);

    return (
        <div className="flex flex-col flex-1 items-center justify-center min-h-screen bg-zinc-50 dark:bg-black px-6">
            <div className="bg-white dark:bg-zinc-900/50 p-8 rounded-2xl shadow-xl max-w-lg w-full text-center border border-red-200 dark:border-red-900/30">
                <h2 className="text-3xl font-bold text-red-600 dark:text-red-500 mb-4">
                    ¡Algo salió mal!
                </h2>

                {/* Renderizamos el mensaje del error capturado en el navegador */}
                <div className="bg-red-50 dark:bg-red-950/30 text-red-800 dark:text-red-200 p-4 rounded-lg text-sm text-left overflow-auto mb-8 break-words font-mono">
                    {error.message || "Ha ocurrido un error inesperado en la aplicación."}
                </div>

                <button
                    onClick={() => reset()}
                    className="flex h-12 w-full mx-auto items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background font-medium transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] sm:w-auto"
                >
                    Intentar de nuevo
                </button>
            </div>
        </div>
    );
}