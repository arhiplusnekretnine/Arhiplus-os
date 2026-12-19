import "./globals.css";
import ThemeToggle from "./theme-toggle";
export const metadata={title:"ARHIPLUS OS",description:"Arhiplus nekretnine – javni portal i interni sistem za upravljanje nekretninama"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="bs"><body><div style={{position:"fixed",right:12,bottom:12,zIndex:1000}}><ThemeToggle/></div>{children}</body></html>}
