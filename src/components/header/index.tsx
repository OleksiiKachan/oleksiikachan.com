import Image from 'next/image';
import Link from 'next/link';

import Menu from 'components/menu';

import styles from './header.module.scss';

const Header = () => {
  return (
    <header className={styles.container}>
      <Link href="/">
        <Image
          alt="Home"
          className="desktop-min"
          width={250}
          height={100}
          src={`https://res.cloudinary.com/oleksiikachan/image/upload/v1546142703/portfolio/images/logo/logo_horizontal_dark.svg`}
        />
        <Image
          alt="Home"
          className="tablet-max"
          width={80}
          height={80}
          src={`https://res.cloudinary.com/oleksiikachan/image/upload/v1546142703/portfolio/images/logo/logo_square_dark.svg`}
        />
      </Link>
      <Menu />
    </header>
  );
};

export default Header;
