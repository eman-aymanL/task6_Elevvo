export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-black bg-gray-900 text-gray-800 dark:text-gray-200 p-4 text-center">
      <p className="text-sm">
        &copy; {new Date().getFullYear()} Freelancer Dashboard. All rights reserved.
      </p>
    </footer>
  );
}
