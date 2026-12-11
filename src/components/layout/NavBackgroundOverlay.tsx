"use client";

type Props = {
  active: boolean;
  onClose: () => void;
};

/** Shared dim-and-blur layer for desktop mega menus and the mobile navigation drawer. */
export function NavBackgroundOverlay({ active, onClose }: Props) {
  return (
    <div
      aria-hidden="true"
      inert={!active}
      data-active={active}
      onPointerDown={onClose}
      className="nav-background-overlay fixed inset-0 z-40 transition-opacity duration-300"
    />
  );
}
