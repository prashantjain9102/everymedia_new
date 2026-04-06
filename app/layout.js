import './globals.css';
import HeaderFooter from './HeaderFooter';
import GlobalSearch from './GlobalSearch';
import PageTransition from './PageTransition';

export const metadata = {
  title: 'Everymedia Technologies — We Shape Perception',
  description: 'Bold campaigns crafted with creative intelligence and perception-driven brand work.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <HeaderFooter>
          <GlobalSearch />
          <PageTransition>{children}</PageTransition>
        </HeaderFooter>
      </body>
    </html>
  );
}
