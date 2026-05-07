import { FacebookIcon, GoogleIcon, InstagramIcon } from "./icons";

export function SocialLinks() {
  return (
    <div className="social-row" aria-label="Social links">
      <a href="https://www.facebook.com/MediSweets" target="_blank" rel="noopener" aria-label="Facebook">
        <FacebookIcon />
      </a>
      <a href="https://www.instagram.com/medisweetss/" target="_blank" rel="noopener" aria-label="Instagram">
        <InstagramIcon />
      </a>
      <a href="https://maps.app.goo.gl/WEepxe2sGPRVyerU7" target="_blank" rel="noopener" aria-label="Google Maps">
        <GoogleIcon />
      </a>
    </div>
  );
}
