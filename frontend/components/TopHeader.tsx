import { Bell, Inbox, MoreVertical, Search, UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";

export default function TopHeader() {
  return (
    <header className="top-header">
      <div className="welcome" id="account">
        <div className="avatar-placeholder" aria-hidden="true" />
        <div className="welcome-copy">
          <span>Selamat Pagi</span>
          <strong>User</strong>
        </div>
      </div>

      <Navbar />

      <div className="header-actions" role="group" aria-label="Menu akun">
        <Button className="icon-button" variant="ghost" size="icon" type="button" aria-label="Notifikasi"><Bell aria-hidden="true" /></Button>
        <Button className="icon-button" variant="ghost" size="icon" type="button" aria-label="Inbox"><Inbox aria-hidden="true" /></Button>
        <span className="profile-label">You</span>
        <Button className="icon-button profile-icon" variant="ghost" size="icon" type="button" aria-label="Profil"><UserCircle aria-hidden="true" /></Button>
        <Button className="icon-button" variant="ghost" size="icon" type="button" aria-label="Lainnya"><MoreVertical aria-hidden="true" /></Button>
      </div>

      <label className="search-box">
        <Search size={21} strokeWidth={2.2} aria-hidden="true" />
        <input type="search" placeholder="Cari pesanan atau postingan" aria-label="Cari pesanan atau postingan" />
      </label>
    </header>
  );
}