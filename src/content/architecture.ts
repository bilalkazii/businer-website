export type ArchitectureCredit = {
  title: string;
  creator: string;
  source: string;
  license: string;
  url: string;
};

export type ArchitectureImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  blurDataURL: string;
  credit: ArchitectureCredit;
};

export const architectureImages = {
  hero: {
    src: "/images/hero-architecture.jpg",
    width: 2400,
    height: 1500,
    alt: "Low-angle view of modern glass-and-steel towers reflecting a bright sky.",
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm7/2wBDARMUFBsXGzQdHTRuST5Jbm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm7/wAARCAAMABQDASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAAQFAQP/xAAhEAACAgECBwAAAAAAAAAAAAABAgARAwUSBBMUISIxQf/EABYBAQEBAAAAAAAAAAAAAAAAAAABAv/EABURAQEAAAAAAAAAAAAAAAAAAAAR/9oADAMBAAIRAxEAPwCXh1J+n5O0Kh9xjiHx5tPG1qI+RPPR00ZKAbdViTmyutgN2m6jHHkYTgzsWJuEUj//2Q==",
    credit: {"title":"Modern Skyscrapers (or Buildings) made with glass","creator":"Michael Gaida","source":"Wikimedia Commons","license":"CC0 1.0","url":"https://commons.wikimedia.org/w/index.php?curid=106697792"},
  },
  heroDetail: {
    src: "/images/hero-detail.jpg",
    width: 1200,
    height: 1500,
    alt: "Close-up of a reflective glass curtain wall with sky reflections.",
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm7/2wBDARMUFBsXGzQdHTRuST5Jbm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm7/wAARCAAZABQDASIAAhEBAxEB/8QAGgAAAQUBAAAAAAAAAAAAAAAAAAEDBAUGAv/EACUQAAECBAUFAQAAAAAAAAAAAAEAAgMREiEEBTEyQRQiUWFxgf/EABUBAQEAAAAAAAAAAAAAAAAAAAEC/8QAFhEBAQEAAAAAAAAAAAAAAAAAAAER/9oADAMBAAIRAxEAPwDjOIvUOqcCDKwPCondhq0IWlzCCI7SGyqbcH0s3HaQ8tdqDqriLMqOaiSZoSFpmhJaGPjZPNMpiyqcS4RCXE35Tj934o79rviCaq8GyE3D2ISH/9k=",
    credit: {"title":"Modern Skyscrapers (or Buildings) made with glass","creator":"Michael Gaida","source":"Wikimedia Commons","license":"CC0 1.0","url":"https://commons.wikimedia.org/w/index.php?curid=106697792"},
  },
  about: {
    src: "/images/about-architecture.jpg",
    width: 1200,
    height: 1500,
    alt: "A dark glass office tower rising above surrounding buildings against a clear sky.",
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm7/2wBDARMUFBsXGzQdHTRuST5Jbm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm7/wAARCAAZABQDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAUDBAYC/8QAIRAAAgICAgEFAAAAAAAAAAAAAQIAAwQxBREzEhNBcXL/xAAXAQEBAQEAAAAAAAAAAAAAAAAAAgME/8QAGREBAAIDAAAAAAAAAAAAAAAAAAERAiFR/9oADAMBAAIRAxEAPwC5c0gqs9FoMmtGyZSS+m5ildgLa6nTPEO8rlHW4io9KIRbYpVyDvuExpVnXJMalCjbAzHY1/s54sPw01/NeVfwZibPMfuM52QdZWbW95ath0YRQNQk2P/Z",
    credit: {"title":"A photograph depicting a cluster of modern high-rise buildings with glass facades against a clear blue sky","creator":"Yam B Chhetri","source":"WordPress Photos","license":"CC0 1.0","url":"https://wordpress.org/photos/photo/221681c83e/"},
  },
  aboutDetail: {
    src: "/images/about-detail.jpg",
    width: 1200,
    height: 1500,
    alt: "Low-angle detail of a glass-and-steel tower facade.",
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm7/2wBDARMUFBsXGzQdHTRuST5Jbm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm7/wAARCAAZABQDASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAAUGAgf/xAAjEAACAQQBAwUAAAAAAAAAAAABAgADBAUhERIxMgYTM1Fx/8QAFgEBAQEAAAAAAAAAAAAAAAAAAQIA/8QAFREBAQAAAAAAAAAAAAAAAAAAAAH/2gAMAwEAAhEDEQA/AEOKrdFcofFxxKf0/c+1cvbsdPsfsiqblWBHcHmVGKYXF5bVEOz3lQKlmPMJh+lWIdwD9QlM5YCQdxvgMgtneo9TnoEUVPITVLyEgqnJZyit23DFgd6hJWv8phEP/9k=",
    credit: {"title":"A low-angle view of two modern skyscrapers featuring sleek glass facades","creator":"Rakesh Lawaju (Racase)","source":"WordPress Photos","license":"CC0 1.0","url":"https://wordpress.org/photos/photo/1516849a67/"},
  },
  ma: {
    src: "/images/ma-architecture.jpg",
    width: 1024,
    height: 1280,
    alt: "Angular glass office tower against a dramatic sky.",
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm7/2wBDARMUFBsXGzQdHTRuST5Jbm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm7/wAARCAAZABQDASIAAhEBAxEB/8QAGAAAAgMAAAAAAAAAAAAAAAAAAAMEBQb/xAAkEAABAwMDBAMAAAAAAAAAAAABAAIDBAUREjFRExQicSEzQv/EABcBAQEBAQAAAAAAAAAAAAAAAAEAAgP/xAAWEQEBAQAAAAAAAAAAAAAAAAAAARH/2gAMAwEAAhEDEQA/AL+gq+7omS/rGHe0uQHUTyo1hjIopDnx1Zyod4uroZWsgOxySukoXLHBrcISKaQVEDJWbOCEhR2u8xMtEkTnaXjyWbkr5JKl0pPwTseEsfU70oqwWno7z0qcNY8NHCFnG7IVqf/Z",
    credit: {"title":"A low-angle view of two modern skyscrapers featuring sleek glass facades","creator":"Rakesh Lawaju (Racase)","source":"WordPress Photos","license":"CC0 1.0","url":"https://wordpress.org/photos/photo/1516849a67/"},
  },
  retainers: {
    src: "/images/retainers-architecture.jpg",
    width: 1200,
    height: 1500,
    alt: "Reflective glass facade with distorted sky reflections.",
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm7/2wBDARMUFBsXGzQdHTRuST5Jbm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm7/wAARCAAZABQDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAMEBQYB/8QAJRAAAgICAQEJAQAAAAAAAAAAAQIAEQMhMQQFEhMyM0FCUXGR/8QAFwEBAAMAAAAAAAAAAAAAAAAAAQACA//EABcRAQEBAQAAAAAAAAAAAAAAAAARAUH/2gAMAwEAAhEDEQA/AIfaItipXusd6lTkoDfJmh6/B46Frp10Zn8ookNyPeaYpIjmr5hOld7hIV3m60sGINFuZW5yptv7G5PlI2X0n/IcJZb6hFp5RCIf/9k=",
    credit: {"title":"Modern Skyscrapers (or Buildings) made with glass","creator":"Michael Gaida","source":"Wikimedia Commons","license":"CC0 1.0","url":"https://commons.wikimedia.org/w/index.php?curid=106697792"},
  },
  other: {
    src: "/images/other-architecture.jpg",
    width: 1200,
    height: 1500,
    alt: "Glass curtain wall with rhythmic spandrel panels and sky reflections.",
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm7/2wBDARMUFBsXGzQdHTRuST5Jbm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm7/wAARCAAZABQDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAMCBAUG/8QAIxAAAgIBAwMFAAAAAAAAAAAAAQIAAxEEEkEFMTIhIjRRgf/EABUBAQEAAAAAAAAAAAAAAAAAAAIB/8QAGREBAAIDAAAAAAAAAAAAAAAAAAECERIh/9oADAMBAAIRAxEAPwCWg02kpcCw5fgNLXWNSopXSoMFueJyovd337jv+48XPa+53JPGYqwM8W2UIdrZBhFFjaSzHJ7QiyOqlVQ5TIHpJEbMHIwJoL8b8mbd4tCRlVns7wiK/AQkJ//Z",
    credit: {"title":"Modern Skyscrapers (or Buildings) made with glass","creator":"Michael Gaida","source":"Wikimedia Commons","license":"CC0 1.0","url":"https://commons.wikimedia.org/w/index.php?curid=106697792"},
  },
} satisfies Record<string, ArchitectureImage>;
