import style from "./Styles/Header.module.css"
function Header() {
  return (
    <header>
      <h1>URL Shortener</h1>
      <nav>
        <a href="/">Login</a> | <a href="/shorturls">Short URLs</a> | <a href="https://localhost:7166/About">About</a>
      </nav>
    </header>
  );
}
export default Header;