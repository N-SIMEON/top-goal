export default function Footer() {
    return (
      <footer className="border-t border-gray-800 mt-16 py-8 text-center text-gray-500 text-sm">
        <p>
          © {new Date().getFullYear()} <span className="text-primary font-semibold">LearnTopGoal</span>. 
          All rights reserved.
        </p>
      </footer>
    );
  }
  