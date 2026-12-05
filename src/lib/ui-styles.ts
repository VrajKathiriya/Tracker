/** Shared button styling for all section submenus so radius and active color stay uniform. */
export function getSubmenuTabClass(isActive: boolean): string {
  return `flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
    isActive
      ? 'bg-indigo-500/15 text-indigo-200 border-indigo-500/35'
      : 'bg-zinc-900/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
  }`;
}

export function getSubmenuBadgeClass(isActive: boolean): string {
  return `text-[10px] px-1.5 py-0.5 rounded-md font-mono border ${
    isActive
      ? 'bg-indigo-500/20 text-indigo-200 border-indigo-400/30'
      : 'bg-zinc-800/90 text-zinc-400 border-zinc-700/80'
  }`;
}
