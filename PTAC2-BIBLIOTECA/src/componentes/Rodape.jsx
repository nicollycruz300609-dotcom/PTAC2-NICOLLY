export default function Rodape() {
  return (
    <footer className="flex flex-col gap-4 border-t border-gray-200 pt-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between dark:border-gray-700 dark:text-gray-400">
      <div>
        <p className="font-semibold">
          Biblioteca Aurora
        </p>

        <p>Conhecimento que transforma.</p>
      </div>

      <div>
        <p>Horário de funcionamento:</p>
        <p>Segunda a sexta: 08h às 18h</p>
      </div>

      <p>© 2026 Biblioteca Aurora</p>
    </footer>
  );
}