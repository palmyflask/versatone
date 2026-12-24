import { Bell, Search, Settings, UserRound } from "lucide-react";
import type { Page } from "../types/music";

interface Props {
  page: Page;
  onNavigate: (page: Page) => void;
  onSearch?: (value: string) => void;
}

export default function TopBar({ page, onNavigate, onSearch }: Props) {
  return (
    <header className="topbar">
      <div className="wordmark" onClick={() => onNavigate("Home")} role="button" tabIndex={0}>
        <span className="brand-mark">v</span> versatone
      </div>
      <div className="top-actions">
        {page === "Home" && (
          <label className="search-control" aria-label="Search tracks">
            <Search size={18} />
            <input placeholder="Search" onChange={(event) => onSearch?.(event.target.value)} />
          </label>
        )}
        <button className="icon-button" aria-label="Notifications"><Bell size={18} /></button>
        <button className="avatar-pill" onClick={() => onNavigate("Profile")} aria-label="Open profile">
          <span className="avatar">J</span>
          <span className="avatar-name">Jayden</span>
          <UserRound size={15} />
        </button>
        {page === "Profile" && (
          <button className="icon-button" onClick={() => onNavigate("Settings")} aria-label="Settings">
            <Settings size={18} />
          </button>
        )}
      </div>
    </header>
  );
}
