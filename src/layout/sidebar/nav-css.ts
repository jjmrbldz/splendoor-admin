
export const navCSS = (open: boolean): React.CSSProperties => ({
  transition: "left ease-in-out 0.3s",
  position: 'absolute',
  left: open ? -22 : 10,
})