import clsx from 'clsx';

export type SpacedeckBannerProps =
  React.AnchorHTMLAttributes<HTMLAnchorElement>;

const SpacedeckBanner = ({
  className = '',
  ...props
}: SpacedeckBannerProps) => {
  return (
    <a
      href="https://store.steampowered.com/app/4755570/SpaceDeck/"
      {...props}
      className={clsx('spacedeck-banner pixel-art', className)}
    >
      <img
        className="spacedeck-banner__planet"
        src="/img/spacedeck/planet.png"
        alt=""
        width={616}
        height={353}
        loading="lazy"
      />
      <img
        className="spacedeck-banner__logo"
        src="/img/spacedeck/logo.png"
        alt="SpaceDeck"
        width={432}
        height={115}
        loading="lazy"
      />
      <span className="spacedeck-banner__btn">
        Wishlist on Steam
        <img
          src="/img/spacedeck/steam.png"
          alt=""
          width={20}
          height={20}
          loading="lazy"
        />
      </span>
    </a>
  );
};

export default SpacedeckBanner;
