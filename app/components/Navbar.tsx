import Link from "next/link"

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        padding: "15px 40px",
        borderBottom: "1px solid #ddd",
        backgroundColor: "#f8f8f8",
      }}
    >
      <div style={{ display: "flex", gap: "20px" }}>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/news">News</Link>
        <Link href="/products">Product</Link>
        
      </div>
      <div style={{ marginLeft: "auto", display: "flex", gap: "15px" }}>
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
      </div>
    </nav>
  )
}