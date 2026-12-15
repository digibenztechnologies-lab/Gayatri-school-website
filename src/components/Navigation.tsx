'use client';

import { useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';
import { navigation } from '@/data/school';

export function Navigation() {
  const path = usePathname();
  const [mobile, setMobile] = useState(false);
  const [dropdown, setDropdown] = useState<string>();
  const menuButton = useRef<HTMLButtonElement>(null);
  const submenuButtons = useRef<Record<string, HTMLButtonElement | null>>({});
  function close() { setMobile(false); setDropdown(undefined); }

  return (
    <nav className="navigation" aria-label="Main navigation" onKeyDown={event => {
      if (event.key !== 'Escape') return;
      if (dropdown) {
        submenuButtons.current[dropdown]?.focus();
        setDropdown(undefined);
      } else if (mobile) {
        close();
        menuButton.current?.focus();
      }
    }}>
      <div className="container nav-inner">
        <button className="menu-toggle" type="button" ref={menuButton} aria-expanded={mobile} aria-controls="main-navigation" onClick={() => mobile ? close() : setMobile(true)}>
          {mobile ? <X size={22} /> : <Menu size={22} />} Menu
        </button>
        <ul id="main-navigation" className={mobile ? 'nav-list mobile-open' : 'nav-list'}>
          {navigation.map((item, index) => {
            const open = dropdown === item.href;
            const active = path === item.href || item.links?.some(link => link.href.split('#')[0] === path);
            const id = `nav-panel-${index}`;
            return (
              <li className={active ? 'nav-item active' : 'nav-item'} key={item.href} onBlur={event => {
                if (open && !event.currentTarget.contains(event.relatedTarget)) setDropdown(undefined);
              }}>
                <div className="nav-row">
                  <Link href={item.href} aria-current={path === item.href ? 'page' : undefined} onClick={close}>{item.label}</Link>
                  {item.links && <button type="button" aria-expanded={open} aria-controls={id} aria-label={`${item.label} submenu`} ref={element => { submenuButtons.current[item.href] = element; }} onClick={() => setDropdown(open ? undefined : item.href)}><ChevronDown size={14} /></button>}
                </div>
                {item.links && <ul className="nav-submenu" id={id} hidden={!open}>{item.links.map(link => <li key={link.href}><Link href={link.href} onClick={close}>{link.label}</Link></li>)}</ul>}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
