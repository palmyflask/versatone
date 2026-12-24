import { Compass, Library, Plus } from "lucide-react";
import type { Page } from "../types/music";

interface Props {
  page: Page;
  onNavigate: (page: Page) => void;
}

export default function BottomPillNav({ page, onNavigate }: Props) {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      <button className={page === "Home" ? "active" : ""} onClick={() => onNavigate("Home")}>
        <Compass size={18} /><span>Home</span>
      </button>
      <button className={`create-nav ${page === "Create" ? "active" : ""}`} onClick={() => onNavigate("Create")}>
        <span className="create-icon"><Plus size={19} /></span><span>Create</span>
      </button>
      <button className={page === "Library" ? "active" : ""} onClick={() => onNavigate("Library")}>
        <Library size={18} /><span>Library</span>
      </button>
    </nav>
  );
}
