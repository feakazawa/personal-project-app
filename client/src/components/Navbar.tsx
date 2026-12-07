import { IoMenuOutline } from "react-icons/io5";

export function Navbar() {
  return (
    <div className="navbar shadow-sm bg-[#0D7259] py-5 px-3">
      <div className="navbar-start">
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-neutral btn-outline border-[#0D7259]"
          >
            <IoMenuOutline className="text-2xl text-white" />
          </div>

          <ul
            tabIndex={-1}
            className="menu menu-lg dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a>Item 1</a>
            </li>
            <li>
              <a>Parent</a>
              <ul className="p-2">
                <li>
                  <a>Submenu 1</a>
                </li>
                <li>
                  <a>Submenu 2</a>
                </li>
              </ul>
            </li>
            <li>
              <a>Item 3</a>
            </li>
          </ul>
        </div>

        <a className="text-2xl text-white font-bold ml-3">
          Fernanda Properties
        </a>
      </div>

      <div className="navbar-end">
        <a className="btn text-lg">Logout</a>
      </div>
    </div>
  );
}
