export function Sidebar() {
  return (
    <aside className="w-64 bg-gray-800 text-white h-full">
      <nav className="p-4">
        <ul>
          <li className="mb-4">
            <a
              href="#"
              className="hover:underline"
            >
              Home
            </a>
          </li>
          <li className="mb-4">
            <a
              href="#"
              className="hover:underline"
            >
              About
            </a>
          </li>
          <li className="mb-4">
            <a
              href="#"
              className="hover:underline"
            >
              Services
            </a>
          </li>
          <li className="mb-4">
            <a
              href="#"
              className="hover:underline"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
