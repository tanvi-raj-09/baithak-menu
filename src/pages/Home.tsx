
import CategoryGrid from "../components/menu/CategoryGrid";

// function OliveDivider() {
//   return (
//     <div className="olive-divider" aria-hidden="true">
//       <span />
//       <svg viewBox="0 0 70 60" fill="none">
//         <path
//           d="M12 48C28 38 43 24 57 8"
//           stroke="currentColor"
//           strokeWidth="1.5"
//           strokeLinecap="round"
//         />
//         <ellipse cx="24" cy="32" rx="5" ry="11"
//           transform="rotate(-45 24 32)" fill="currentColor" />
//         <ellipse cx="34" cy="25" rx="5" ry="11"
//           transform="rotate(45 34 25)" fill="currentColor" />
//         <ellipse cx="43" cy="16" rx="5" ry="11"
//           transform="rotate(-45 43 16)" fill="currentColor" />
//         <ellipse cx="52" cy="10" rx="5" ry="10"
//           transform="rotate(45 52 10)" fill="currentColor" />
//         <ellipse cx="15" cy="41" rx="4" ry="9"
//           transform="rotate(-45 15 41)" fill="currentColor" />
//       </svg>
//       <span />
//     </div>
// );
// }

export default function Home() {
  return (
    <main className="page-shell">

      {/* Brand Header */}
      <header className="brand-header">
        <h1>बैठक</h1>
        <p>A Taste of Roots.</p>
      </header>

      <div className="header-divider" />

      {/* Categories */}
      <section className="category-section">
        <h2 className="section-heading">
          Our Category
        </h2>

        <CategoryGrid />
      </section>

      {/* Decorative Footer */}
      {/* <OliveDivider /> */}

    </main>
  );
}
