import Link from "next/link";
import { IoGameController } from "react-icons/io5";

export default function NotFound() {
    return (
        <div className="flex flex-col flex-1 items-center justify-center min-h-screen bg-zinc-50 dark:bg-black px-6">
            <div className="flex flex-col items-center text-center space-y-6 max-w-md">
                <IoGameController
                    size={100}
                    className="text-zinc-300 dark:text-zinc-800 drop-shadow-md"
                />

                <h2 className="text-4xl font-bold tracking-tight text-black dark:text-zinc-50">
                    404 - No Encontrado
                </h2>

                <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                    No pudimos encontrar el recurso o la ruta que estás buscando. Puede que haya sido eliminada o que la URL sea incorrecta.
                </p>

                <Link
                    href="/"
                    className="mt-6 flex h-12 items-center justify-center rounded-full border border-solid border-black/[.08] px-8 font-medium transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] text-black dark:text-white"
                >
                    Volver al Inicio
                </Link>
            </div>
        </div>
    );
}